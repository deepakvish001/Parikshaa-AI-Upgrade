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
    int perMinute, perGig;

public:
    PayPerUse(int perMinute, int perGig) : perMinute(perMinute), perGig(perGig) {}
    optional<Quote> quote(const Usage& usage) override {
        int price = usage.minutes * perMinute + usage.gigs * perGig;
        return Quote{price, "counted " + to_string(usage.minutes) + " minutes and " + to_string(usage.gigs) + " gb"};
    }
};

class Pack : public Plan {
    int price, minutes, gigs;

public:
    Pack(int price, int minutes, int gigs) : price(price), minutes(minutes), gigs(gigs) {}
    optional<Quote> quote(const Usage& usage) override {
        if (usage.minutes > minutes || usage.gigs > gigs) return nullopt;
        return Quote{price, "unused " + to_string(minutes - usage.minutes) + " minutes and " +
                                to_string(gigs - usage.gigs) + " gb"};
    }
};

class Adviser {
    vector<pair<string, shared_ptr<Plan>>> plans;

    int place(const string& name) const {
        for (int i = 0; i < (int)plans.size(); i++) if (plans[i].first == name) return i;
        return -1;
    }

public:
    bool add(const string& name, shared_ptr<Plan> plan) {
        if (place(name) >= 0) return false;
        plans.emplace_back(name, move(plan));
        return true;
    }
    bool remove(const string& name) {
        int i = place(name);
        if (i < 0) return false;
        plans.erase(plans.begin() + i);
        return true;
    }
    string advise(const Usage& usage) {
        string winner;
        optional<Quote> best;
        for (auto& [name, plan] : plans) {
            optional<Quote> quote = plan->quote(usage);
            if (quote && (!best || quote->price < best->price)) {
                winner = name;
                best = quote;
            }
        }
        return best ? winner + " " + to_string(best->price) + " " + best->reason : "none";
    }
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
