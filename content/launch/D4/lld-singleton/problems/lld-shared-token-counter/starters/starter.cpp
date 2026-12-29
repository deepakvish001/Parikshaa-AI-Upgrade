#include <bits/stdc++.h>
using namespace std;

class TokenCounter {
public:
    static TokenCounter& getInstance() { return *new TokenCounter(); } // TODO
    int nextToken() { return 0; }
    int given() const { return 0; }
};

class Desk {
public:
    explicit Desk(const string& name) {}
    string callNext() { return ""; }
    int lastToken() const { return 0; }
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
