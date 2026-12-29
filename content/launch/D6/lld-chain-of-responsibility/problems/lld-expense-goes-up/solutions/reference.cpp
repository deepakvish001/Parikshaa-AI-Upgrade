#include <bits/stdc++.h>
using namespace std;

struct Approver {
    virtual ~Approver() = default;
    virtual string approve(long long amount) = 0;
};

class Officer : public Approver {
    string name;
    long long limit;
    shared_ptr<Approver> next;
    bool away = false;
    long long sum = 0;

public:
    Officer(string name, long long limit) : name(move(name)), limit(limit) {}
    void setNext(shared_ptr<Approver> above) { next = move(above); }
    void setAway(bool isAway) { away = isAway; }
    string approve(long long amount) override {
        if (!away && amount <= limit) {
            sum += amount;
            return name;
        }
        return next ? next->approve(amount) : "nobody";
    }
    long long total() const { return sum; }
};

// ---- The program around your class. ----
class Board : public Approver {
    string name;
    long long step;

public:
    Board(string name, long long step) : name(move(name)), step(step) {}
    string approve(long long amount) override { return amount % step == 0 ? name : "nobody"; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Officer>> officers;
    map<string, shared_ptr<Approver>> all;
    while (q--) {
        string word, name, other;
        long long x;
        cin >> word >> name;
        if (word == "officer") { cin >> x; all[name] = officers[name] = make_shared<Officer>(name, x); }
        else if (word == "board") { cin >> x; all[name] = make_shared<Board>(name, x); }
        else if (word == "next") { cin >> other; officers[name]->setNext(all[other]); }
        else if (word == "away" || word == "back") officers[name]->setAway(word == "away");
        else if (word == "claim") { cin >> x; cout << officers[name]->approve(x) << "\n"; }
        else cout << officers[name]->total() << "\n";
    }
}
