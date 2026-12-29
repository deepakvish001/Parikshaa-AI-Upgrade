#include <bits/stdc++.h>
using namespace std;

struct Usage {
    int minutes, gigs;
};

struct Quote {
    int price;
    string reason;
};

struct Plan {
    virtual ~Plan() = default;
    virtual optional<Quote> quote(const Usage& usage) = 0;
};

class PayPerUse : public Plan {
public:
    PayPerUse(int perMinute, int perGig) {} // TODO
    optional<Quote> quote(const Usage& usage) override { return nullopt; }
};

class Pack : public Plan {
public:
    Pack(int price, int minutes, int gigs) {}
    optional<Quote> quote(const Usage& usage) override { return nullopt; }
};

class Adviser {
public:
    bool add(const string& name, shared_ptr<Plan> plan) { return false; }
    bool remove(const string& name) { return false; }
    string advise(const Usage& usage) { return ""; }
};

// ---- The program around your classes. ----
class Trial : public Plan {
    int price, asked = 0;

public:
    explicit Trial(int price) : price(price) {}
    optional<Quote> quote(const Usage&) override { return Quote{price, "asked " + to_string(++asked) + " times"}; }
};

int main() {
    int q;
    cin >> q;
    Adviser adviser;
    while (q--) {
        string kind, name;
        int a, b, c;
        cin >> kind;
        if (kind == "advise") {
            cin >> a >> b;
            cout << adviser.advise(Usage{a, b}) << "\n";
            continue;
        }
        cin >> name;
        if (kind == "remove") {
            cout << (adviser.remove(name) ? "removed\n" : "unknown\n");
            continue;
        }
        shared_ptr<Plan> plan;
        if (kind == "use") { cin >> a >> b; plan = make_shared<PayPerUse>(a, b); }
        else if (kind == "pack") { cin >> a >> b >> c; plan = make_shared<Pack>(a, b, c); }
        else { cin >> a; plan = make_shared<Trial>(a); }
        cout << (adviser.add(name, plan) ? "added\n" : "taken\n");
    }
}
