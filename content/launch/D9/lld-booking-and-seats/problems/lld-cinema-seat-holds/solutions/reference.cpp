#include <bits/stdc++.h>
using namespace std;

struct Till {
    virtual ~Till() = default;
    virtual bool charge(const string& who, int amount) = 0;
};

enum class State { open, paid, released };

struct Hold {
    string who;
    int amount, until;
    State state = State::open;

    Hold(string who, int amount, int until) : who(move(who)), amount(amount), until(until) {}
    bool isOpen(int now) const { return state == State::open && now < until; }
    bool blocks(int now) const { return state == State::paid || isOpen(now); }
};

struct Seat {
    string kind;
    int price;
    shared_ptr<Hold> last;

    bool isFree(int now) const { return !last || !last->blocks(now); }
};

class Cinema {
    shared_ptr<Till> till;
    int holdFor;
    map<string, vector<Seat>> shows;
    vector<shared_ptr<Hold>> holds;

    shared_ptr<Hold> find(int number) const {
        return number >= 1 && number <= (int)holds.size() ? holds[number - 1] : nullptr;
    }

public:
    Cinema(shared_ptr<Till> till, int holdFor) : till(move(till)), holdFor(holdFor) {}
    bool addShow(const string& show) { return shows.emplace(show, vector<Seat>{}).second; }
    int addSeats(const string& show, const string& kind, int price, int count) {
        auto it = shows.find(show);
        if (it == shows.end()) return 0;
        for (const Seat& s : it->second)
            if (s.kind == kind) return 0;
        int first = (int)it->second.size() + 1;
        while (count--) it->second.push_back({kind, price, nullptr});
        return first;
    }
    int hold(const string& show, const string& who, const vector<int>& seats, int now) {
        auto it = shows.find(show);
        if (it == shows.end()) return 0;
        auto& all = it->second;
        int amount = 0;
        for (int n : seats) {
            if (n < 1 || n > (int)all.size() || !all[n - 1].isFree(now)) return 0;
            amount += all[n - 1].price;
        }
        auto hold = make_shared<Hold>(who, amount, now + holdFor);
        for (int n : seats) all[n - 1].last = hold;
        holds.push_back(hold);
        return (int)holds.size();
    }
    string pay(int number, int now) {
        auto hold = find(number);
        if (!hold) return "unknown";
        if (hold->state == State::paid) return "paid";
        if (!hold->isOpen(now)) return "over";
        if (!till->charge(hold->who, hold->amount)) return "declined";
        hold->state = State::paid;
        return "ok";
    }
    bool release(int number, int now) {
        auto hold = find(number);
        if (!hold || !hold->isOpen(now)) return false;
        hold->state = State::released;
        return true;
    }
    vector<int> free(const string& show, const string& kind, int now) const {
        vector<int> numbers;
        auto it = shows.find(show);
        if (it == shows.end()) return numbers;
        for (size_t i = 0; i < it->second.size(); i++)
            if (it->second[i].kind == kind && it->second[i].isFree(now)) numbers.push_back((int)i + 1);
        return numbers;
    }
};

// ---- The program around your classes. ----
class Wallets : public Till {
public:
    map<string, int> money;
    bool charge(const string& who, int amount) override {
        bool ok = money[who] >= amount;
        if (ok) money[who] -= amount;
        cout << "till " << who << " " << amount << (ok ? " yes\n" : " no\n");
        return ok;
    }
};

int main() {
    int q;
    cin >> q;
    shared_ptr<Wallets> till;
    unique_ptr<Cinema> cinema;
    while (q--) {
        string name, a, b;
        int n, m, k;
        cin >> name;
        if (name == "new") {
            cin >> n;
            till = make_shared<Wallets>();
            cinema = make_unique<Cinema>(till, n);
        } else if (name == "wallet") { cin >> a >> n; till->money[a] += n; }
        else if (name == "show") { cin >> a; cout << (cinema->addShow(a) ? "yes" : "no") << "\n"; }
        else if (name == "seats") { cin >> a >> b >> n >> m; cout << cinema->addSeats(a, b, n, m) << "\n"; }
        else if (name == "hold") {
            cin >> a >> b >> n >> k;
            vector<int> seats(k);
            for (int& s : seats) cin >> s;
            cout << cinema->hold(a, b, seats, n) << "\n";
        } else if (name == "pay") {
            cin >> n >> m;
            string word = cinema->pay(n, m);
            cout << word << "\n";
        } else if (name == "release") { cin >> n >> m; cout << (cinema->release(n, m) ? "yes" : "no") << "\n"; }
        else {
            cin >> a >> b >> n;
            string text;
            for (int s : cinema->free(a, b, n)) text += (text.empty() ? "" : " ") + to_string(s);
            cout << (text.empty() ? "-" : text) << "\n";
        }
    }
}
