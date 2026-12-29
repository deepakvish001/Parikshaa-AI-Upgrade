#include <bits/stdc++.h>
using namespace std;

struct Partner {
    virtual ~Partner() = default;
    virtual int quote(int grams, int km) const = 0;
    virtual bool book(const string& id, int grams, int km) = 0;
    virtual bool cancel(const string& id) = 0;
    virtual int due() const = 0;
};

class CyclePartner : public Partner {
    map<string, int> open;
public:
    int quote(int grams, int km) const override {
        if (grams > 5000) throw invalid_argument("too heavy for a cycle");
        return 10 + 2 * km;
    }

    bool book(const string& id, int grams, int km) override {
        if (open.count(id)) return false;
        open[id] = quote(grams, km);
        return true;
    }

    bool cancel(const string& id) override { return open.erase(id) > 0; }
    int due() const override {
        int sum = 0;
        for (const auto& o : open) sum += o.second;
        return sum;
    }
};

class VanPartner : public Partner {
    map<string, int> prices;
    int sum = 0;
public:
    int quote(int grams, int km) const override {
        if (grams < 2000) throw invalid_argument("too light for a van");
        return 60 + km + 4 * ((grams + 999) / 1000);
    }

    bool book(const string& id, int grams, int km) override {
        int price = quote(grams, km);
        prices[id] = price;
        sum += price;
        return true;
    }

    bool cancel(const string& id) override {
        if (!prices.count(id)) return false;
        sum -= prices[id];
        prices.erase(id);
        return true;
    }

    int due() const override { return sum; }
};

class DronePartner : public Partner {
    map<string, int> prices;
    int paise = 0;
public:
    int quote(int grams, int km) const override { return km <= 20 ? 2550 + grams : 0; }
    bool book(const string& id, int grams, int km) override {
        if (prices.count(id) || km > 20) return false;
        prices[id] = quote(grams, km);
        paise += prices[id];
        return true;
    }

    bool cancel(const string& id) override {
        if (!prices.count(id)) return false;
        paise -= prices[id] / 2;
        prices.erase(id);
        return true;
    }

    int due() const override { return paise; }
};

class Dispatcher {
public:
    void addPartner(const string& name, shared_ptr<Partner> partner) {} // TODO
    string send(const string& id, int grams, int km) { return "-"; }
    bool cancel(const string& id) { return false; }
    int total() const { return 0; }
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
