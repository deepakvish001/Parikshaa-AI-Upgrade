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
public:
    explicit Deck(const vector<Card>& cards) {} // TODO
    unique_ptr<Card> draw() { return nullptr; }
    void putUnder(const Card& card) {}
    int left() const { return 0; }
};

class Table {
public:
    Table(const vector<string>& names, shared_ptr<Deck> deck) {}
    bool deal(int count) { return false; }
    bool swap(const string& name, int place) { return false; }
    vector<Card> hand(const string& name) const { return {}; }
    int score(const string& name, const Scoring& scoring) const { return 0; }
    vector<string> best(const Scoring& scoring) const { return {}; }
};

class Pips : public Scoring {
public:
    explicit Pips(int limit) {}
    int score(vector<Card>& cards) const override { return 0; }
};

class BestSuit : public Scoring {
public:
    int score(vector<Card>& cards) const override { return 0; }
};

class WithPairs : public Scoring {
public:
    WithPairs(shared_ptr<Scoring> inner, int bonus) {}
    int score(vector<Card>& cards) const override { return 0; }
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
