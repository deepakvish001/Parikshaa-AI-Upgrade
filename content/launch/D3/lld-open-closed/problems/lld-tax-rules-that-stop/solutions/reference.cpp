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
    string label, goods;
    long long percent;

public:
    PercentTax(string name, string kind, long long percent) : label(move(name)), goods(move(kind)), percent(percent) {}
    string name() const override { return label; }
    bool applies(const string& kind, long long) const override { return kind == goods; }
    long long tax(const string&, long long amount) const override { return amount * percent / 100; }
    bool stops() const override { return false; }
};

class FreeBelow : public TaxRule {
    string label;
    long long limit;

public:
    FreeBelow(string name, long long limit) : label(move(name)), limit(limit) {}
    string name() const override { return label; }
    bool applies(const string&, long long amount) const override { return amount < limit; }
    long long tax(const string&, long long) const override { return 0; }
    bool stops() const override { return true; }
};

class TaxEngine {
    vector<shared_ptr<TaxRule>> rules;

    vector<const TaxRule*> counted(const string& kind, long long amount) const {
        vector<const TaxRule*> counted;
        for (const auto& rule : rules) {
            if (!rule->applies(kind, amount)) continue;
            counted.push_back(rule.get());
            if (rule->stops()) break;
        }
        return counted;
    }
    int place(const string& name) const {
        for (size_t i = 0; i < rules.size(); i++) if (rules[i]->name() == name) return i;
        return -1;
    }
    bool insertAt(int at, shared_ptr<TaxRule> rule) {
        if (at < 0 || place(rule->name()) >= 0) return false;
        rules.insert(rules.begin() + at, move(rule));
        return true;
    }

public:
    bool addRule(shared_ptr<TaxRule> rule) { return insertAt(rules.size(), move(rule)); }
    bool addRuleBefore(shared_ptr<TaxRule> rule, const string& name) { return insertAt(place(name), move(rule)); }
    long long taxOn(const string& kind, long long amount) const {
        long long sum = 0;
        for (const TaxRule* rule : counted(kind, amount)) sum += rule->tax(kind, amount);
        return sum;
    }
    vector<string> trail(const string& kind, long long amount) const {
        vector<string> names;
        for (const TaxRule* rule : counted(kind, amount)) names.push_back(rule->name());
        return names;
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
