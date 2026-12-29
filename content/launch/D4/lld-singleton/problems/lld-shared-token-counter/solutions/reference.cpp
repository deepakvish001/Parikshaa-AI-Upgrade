#include <bits/stdc++.h>
using namespace std;

class TokenCounter {
    int count = 0;
    TokenCounter() = default;

public:
    TokenCounter(const TokenCounter&) = delete;
    TokenCounter& operator=(const TokenCounter&) = delete;

    static TokenCounter& getInstance() {
        static TokenCounter one;
        return one;
    }
    int nextToken() { return ++count; }
    int given() const { return count; }
};

class Desk {
    string name;
    int last = 0;

public:
    explicit Desk(const string& name) : name(name) {}
    string callNext() {
        last = TokenCounter::getInstance().nextToken();
        return name + "-" + to_string(last);
    }
    int lastToken() const { return last; }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Desk>> desks;
    while (q--) {
        string name, desk;
        cin >> name;
        if (name == "kiosk") cout << TokenCounter::getInstance().nextToken() << "\n";
        else if (name == "given") cout << TokenCounter::getInstance().given() << "\n";
        else {
            cin >> desk;
            if (name == "open" || !desks.count(desk)) desks[desk] = make_shared<Desk>(desk);
            if (name == "call") cout << desks[desk]->callNext() << "\n";
            else if (name == "last") cout << desks[desk]->lastToken() << "\n";
        }
    }
}
