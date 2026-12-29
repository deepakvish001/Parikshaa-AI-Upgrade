#include <bits/stdc++.h>
using namespace std;

struct Card {
    int rank;
    string suit;
};

struct Scoring {
    virtual ~Scoring() = default;
    virtual int score(vector<Card>& cards) const = 0;
};

class Deck {
    deque<Card> cards;

public:
    explicit Deck(const vector<Card>& cards) : cards(cards.begin(), cards.end()) {}
    unique_ptr<Card> draw() {
        if (cards.empty()) return nullptr;
        auto top = make_unique<Card>(cards.front());
        cards.pop_front();
        return top;
    }
    void putUnder(const Card& card) { cards.push_back(card); }
    int left() const { return (int)cards.size(); }
};

class Table {
    vector<string> names;
    map<string, vector<Card>> hands;
    shared_ptr<Deck> deck;

public:
    Table(const vector<string>& names, shared_ptr<Deck> deck) : names(names), deck(std::move(deck)) {
        for (const auto& name : names) hands[name];
    }
    bool deal(int count) {
        if (deck->left() < count * (int)names.size()) return false;
        for (int i = 0; i < count; i++)
            for (const auto& name : names) hands[name].push_back(*deck->draw());
        return true;
    }
    bool swap(const string& name, int place) {
        auto& hand = hands.at(name);
        if (place > (int)hand.size() || deck->left() == 0) return false;
        Card old = hand[place - 1];
        hand.erase(hand.begin() + place - 1);
        hand.push_back(*deck->draw());
        deck->putUnder(old);
        return true;
    }
    vector<Card> hand(const string& name) const { return hands.at(name); }
    int score(const string& name, const Scoring& scoring) const {
        auto cards = hand(name);
        return scoring.score(cards);
    }
    vector<string> best(const Scoring& scoring) const {
        vector<string> top;
        int most = INT_MIN;
        for (const auto& name : names) {
            int points = score(name, scoring);
            if (points > most) {
                top.clear();
                most = points;
            }
            if (points == most) top.push_back(name);
        }
        return top;
    }
};

class Pips : public Scoring {
    int limit;

public:
    explicit Pips(int limit) : limit(limit) {}
    int score(vector<Card>& cards) const override {
        int total = 0;
        for (const auto& card : cards) total += min(card.rank, 10);
        return total <= limit ? total : 0;
    }
};

class BestSuit : public Scoring {
public:
    int score(vector<Card>& cards) const override {
        map<string, int> sums;
        int most = 0;
        for (const auto& card : cards) most = max(most, sums[card.suit] += card.rank);
        return most;
    }
};

class WithPairs : public Scoring {
    shared_ptr<Scoring> inner;
    int bonus;

public:
    WithPairs(shared_ptr<Scoring> inner, int bonus) : inner(std::move(inner)), bonus(bonus) {}
    int score(vector<Card>& cards) const override {
        map<int, int> held;
        int pairs = 0;
        for (const auto& card : cards) pairs += ++held[card.rank] == 2;
        auto copy = cards;
        return inner->score(copy) + pairs * bonus;
    }
};

// ---- The program around your classes. ----
class Ends : public Scoring {
public:
    int score(vector<Card>& cards) const override {
        sort(cards.begin(), cards.end(), [](const Card& a, const Card& b) { return a.rank < b.rank; });
        int points = cards.empty() ? 0 : cards.back().rank - cards.front().rank;
        cards.clear();
        return points;
    }
};

shared_ptr<Scoring> rule() {
    string kind;
    int number;
    cin >> kind;
    if (kind == "suit") return make_shared<BestSuit>();
    if (kind == "ends") return make_shared<Ends>();
    cin >> number;
    if (kind == "pips") return make_shared<Pips>(number);
    return make_shared<WithPairs>(rule(), number);
}

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Table>> tables;
    map<string, shared_ptr<Deck>> decks;
    while (q--) {
        string name, t, who;
        int k;
        cin >> name >> t;
        if (name == "table") {
            cin >> k;
            vector<string> names(k);
            for (auto& n : names) cin >> n;
            cin >> k;
            vector<Card> cards(k);
            for (auto& card : cards) {
                string x;
                cin >> x;
                card = {stoi(x), x.substr(x.size() - 1)};
            }
            decks[t] = make_shared<Deck>(cards);
            cards.clear();
            tables[t] = make_shared<Table>(names, decks[t]);
            continue;
        }
        Table& table = *tables.at(t);
        if (name == "deal") { cin >> k; cout << (table.deal(k) ? "yes" : "no") << "\n"; }
        else if (name == "swap") { cin >> who >> k; cout << (table.swap(who, k) ? "yes" : "no") << "\n"; }
        else if (name == "hand") {
            cin >> who;
            string text;
            for (const auto& card : table.hand(who)) text += (text.empty() ? "" : " ") + to_string(card.rank) + card.suit;
            cout << (text.empty() ? "-" : text) << "\n";
        }
        else if (name == "left") cout << decks[t]->left() << "\n";
        else if (name == "score") { cin >> who; cout << table.score(who, *rule()) << "\n"; }
        else {
            string text;
            for (const auto& n : table.best(*rule())) text += (text.empty() ? "" : " ") + n;
            cout << text << "\n";
        }
    }
}
