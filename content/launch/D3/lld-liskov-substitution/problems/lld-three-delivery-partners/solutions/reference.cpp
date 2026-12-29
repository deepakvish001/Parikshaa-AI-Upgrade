#include <bits/stdc++.h>
using namespace std;

struct Partner {
    virtual ~Partner() = default;
    virtual int quote(int grams, int km) const = 0;
    virtual bool book(const string& id, int grams, int km) = 0;
    virtual bool cancel(const string& id) = 0;
    virtual int due() const = 0;
};

class LedgerPartner : public Partner {
    map<string, int> open;
    int sum = 0;

protected:
    static int started(int amount, int step) { return (amount + step - 1) / step; }

public:
    bool book(const string& id, int grams, int km) override {
        if (open.count(id)) return false;
        sum += open[id] = quote(grams, km);
        return true;
    }
    bool cancel(const string& id) override {
        auto it = open.find(id);
        if (it == open.end()) return false;
        sum -= it->second;
        open.erase(it);
        return true;
    }
    int due() const override { return sum; }
};

class CyclePartner : public LedgerPartner {
public:
    int quote(int grams, int km) const override { return started(grams, 5000) * (10 + 2 * km); }
};

class VanPartner : public LedgerPartner {
public:
    int quote(int grams, int km) const override { return 60 + km + 4 * started(max(grams, 2000), 1000); }
};

class DronePartner : public LedgerPartner {
public:
    int quote(int grams, int km) const override {
        int paise = 2550 * started(km, 20) + grams;
        return started(paise, 100);
    }
};

class Dispatcher {
    vector<pair<string, shared_ptr<Partner>>> partners;
    map<string, shared_ptr<Partner>> sent;

public:
    void addPartner(const string& name, shared_ptr<Partner> partner) { partners.push_back({name, move(partner)}); }
    string send(const string& id, int grams, int km) {
        if (sent.count(id) || partners.empty()) return "-";
        const auto* best = &partners[0];
        int least = best->second->quote(grams, km);
        for (const auto& p : partners) {
            int price = p.second->quote(grams, km);
            if (price < least) { best = &p; least = price; }
        }
        best->second->book(id, grams, km);
        sent[id] = best->second;
        return best->first;
    }
    bool cancel(const string& id) {
        auto it = sent.find(id);
        if (it == sent.end()) return false;
        auto partner = it->second;
        sent.erase(it);
        return partner->cancel(id);
    }
    int total() const {
        int sum = 0;
        for (const auto& p : partners) sum += p.second->due();
        return sum;
    }
};

// ---- The program around your classes. ----
class Walker : public Partner {
    map<string, int> jobs;

public:
    int quote(int grams, int km) const override { return 6 * km + 4 * ((grams + 999) / 1000); }
    bool book(const string& id, int grams, int km) override { return jobs.insert({id, quote(grams, km)}).second; }
    bool cancel(const string& id) override { return jobs.erase(id) > 0; }
    int due() const override {
        int sum = 0;
        for (const auto& j : jobs) sum += j.second;
        return sum;
    }
};

string test(Partner& p) {
    try {
        int before = p.due();
        for (auto [grams, km] : vector<pair<int, int>>{{1, 1}, {1999, 20}, {5000, 7}, {5001, 21}, {20000, 60}}) {
            int price = p.quote(grams, km);
            if (price < 1) return "price";
            if (!p.book("#1", grams, km)) return "refused";
            if (p.due() != before + price) return "money";
            if (p.book("#1", grams, km)) return "twice";
            if (!p.cancel("#1")) return "refused";
            if (p.due() != before) return "money";
            if (p.cancel("#1")) return "twice";
        }
        return "ok";
    } catch (const invalid_argument&) {
        return "refused";
    }
}

string quote(const Partner& p, int grams, int km) {
    try {
        return to_string(p.quote(grams, km));
    } catch (const invalid_argument&) {
        return "refused";
    }
}

shared_ptr<Partner> make(const string& kind) {
    if (kind == "cycle") return make_shared<CyclePartner>();
    if (kind == "van") return make_shared<VanPartner>();
    if (kind == "drone") return make_shared<DronePartner>();
    return make_shared<Walker>();
}

int main() {
    int q, grams, km;
    cin >> q;
    map<string, shared_ptr<Partner>> partners;
    Dispatcher office;
    while (q--) {
        string what, name, kind;
        cin >> what;
        if (what != "total") cin >> name;
        if (what == "partner") { cin >> kind; partners[name] = make(kind); office.addPartner(name, partners[name]); }
        else if (what == "test") cout << test(*partners[name]) << "\n";
        else if (what == "quote") { cin >> grams >> km; cout << quote(*partners[name], grams, km) << "\n"; }
        else if (what == "due") cout << partners[name]->due() << "\n";
        else if (what == "send") { cin >> grams >> km; cout << office.send(name, grams, km) << "\n"; }
        else if (what == "cancel") cout << (office.cancel(name) ? "yes\n" : "no\n");
        else cout << office.total() << "\n";
    }
}
