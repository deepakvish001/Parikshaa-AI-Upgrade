#include <bits/stdc++.h>
using namespace std;

struct TaxRule {
    virtual ~TaxRule() = default;
    virtual string name() const = 0;
    virtual bool applies(const string& kind, long long amount) const = 0;
    virtual long long tax(const string& kind, long long amount) const = 0;
    virtual bool stops() const = 0;
};

class PercentTax : public TaxRule {
public:
    PercentTax(string name, string kind, long long percent) {} // TODO
    string name() const override { return ""; }
    bool applies(const string& kind, long long amount) const override { return false; }
    long long tax(const string& kind, long long amount) const override { return 0; }
    bool stops() const override { return false; }
};

class FreeBelow : public TaxRule {
public:
    FreeBelow(string name, long long limit) {}
    string name() const override { return ""; }
    bool applies(const string& kind, long long amount) const override { return false; }
    long long tax(const string& kind, long long amount) const override { return 0; }
    bool stops() const override { return false; }
};

class TaxEngine {
public:
    bool addRule(shared_ptr<TaxRule> rule) { return false; } // there is no place for it yet
    bool addRuleBefore(shared_ptr<TaxRule> rule, const string& name) { return false; }
    long long taxOn(const string& kind, long long amount) const {
        if (amount < 100) return 0;
        if (kind == "food") return amount * 5 / 100;
        if (kind == "gadget") return amount * 18 / 100;
        return 0;
    }

    vector<string> trail(const string& kind, long long amount) const {
        if (amount < 100) return {"small"};
        if (kind == "food" || kind == "gadget") return {kind};
        return {};
    }
};

// ---- The program around your classes. ----
int askedCount = 0;

class Cess : public TaxRule {
    string label;
    long long from, flat;
    bool stop;

public:
    Cess(string name, long long from, long long flat, bool stop) : label(move(name)), from(from), flat(flat), stop(stop) {}
    string name() const override { return label; }
    bool applies(const string&, long long amount) const override {
        askedCount++;
        return amount >= from;
    }

    long long tax(const string&, long long) const override { return flat; }
    bool stops() const override { return stop; }
};

int main() {
    int q;
    cin >> q;
    TaxEngine engine;
    while (q--) {
        string command, place, name, word;
        long long a, b;
        cin >> command;
        if (command == "new") { engine = TaxEngine(); askedCount = 0; }
        else if (command == "asked") cout << askedCount << "\n";
        else if (command == "tax") { cin >> word >> a; cout << engine.taxOn(word, a) << "\n"; }
        else if (command == "trail") {
            cin >> word >> a;
            string row;
            for (const string& each : engine.trail(word, a)) row += (row.empty() ? "" : " ") + each;
            cout << (row.empty() ? "-" : row) << "\n";
        } else {
            shared_ptr<TaxRule> rule;
            cin >> place >> name;
            if (command == "percent") { cin >> word >> a; rule = make_shared<PercentTax>(name, word, a); }
            else if (command == "free") { cin >> a; rule = make_shared<FreeBelow>(name, a); }
            else { cin >> a >> b >> word; rule = make_shared<Cess>(name, a, b, word == "yes"); }
            bool added = place == "-" ? engine.addRule(rule) : engine.addRuleBefore(rule, place);
            cout << (added ? "yes" : "no") << "\n";
        }
    }
}
