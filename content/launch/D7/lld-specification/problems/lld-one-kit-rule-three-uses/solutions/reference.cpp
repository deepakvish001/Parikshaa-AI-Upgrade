#include <bits/stdc++.h>
using namespace std;

const vector<string> FIELDS = {"plates", "spoons", "cups", "bowls"};

class Kit {
    map<string, int> counts;

public:
    Kit(int plates, int spoons, int cups, int bowls)
        : counts{{"plates", plates}, {"spoons", spoons}, {"cups", cups}, {"bowls", bowls}} {}
    int get(const string& field) const { return counts.at(field); }
    void set(const string& field, int n) { counts[field] = n; }
    int total() const { return get("plates") + get("spoons") + get("cups") + get("bowls"); }
    shared_ptr<Kit> copy() const { return make_shared<Kit>(*this); }
};

struct Rule {
    virtual ~Rule() = default;
    virtual bool accepts(const Kit& kit) const = 0;
    virtual void lift(Kit& kit) const = 0;
};

class AtLeast : public Rule {
    string field;
    int n;

public:
    AtLeast(const string& field, int n) : field(field), n(n) {}
    bool accepts(const Kit& kit) const override { return kit.get(field) >= n; }
    void lift(Kit& kit) const override { if (!accepts(kit)) kit.set(field, n); }
};

class AtMost : public Rule {
    string field;
    int n;

public:
    AtMost(const string& field, int n) : field(field), n(n) {}
    bool accepts(const Kit& kit) const override { return kit.get(field) <= n; }
    void lift(Kit&) const override {}
};

class Every : public Rule {
    vector<shared_ptr<Rule>> rules;

public:
    Every(const vector<shared_ptr<Rule>>& rules) : rules(rules) {}
    bool accepts(const Kit& kit) const override {
        return all_of(rules.begin(), rules.end(), [&](const auto& r) { return r->accepts(kit); });
    }
    void lift(Kit& kit) const override { for (const auto& r : rules) r->lift(kit); }
};

class When : public Rule {
    string field;
    int n;
    shared_ptr<Rule> rule;
    bool countsFor(const Kit& kit) const { return kit.get(field) >= n; }

public:
    When(const string& field, int n, shared_ptr<Rule> rule) : field(field), n(n), rule(move(rule)) {}
    bool accepts(const Kit& kit) const override { return !countsFor(kit) || rule->accepts(kit); }
    void lift(Kit& kit) const override { if (countsFor(kit)) rule->lift(kit); }
};

class KitDesk {
    shared_ptr<Rule> rule;

public:
    KitDesk(shared_ptr<Rule> rule) : rule(move(rule)) {}
    bool check(const Kit& kit) const { return rule->accepts(kit); }
    vector<shared_ptr<Kit>> filter(const vector<shared_ptr<Kit>>& kits) const {
        vector<shared_ptr<Kit>> got;
        for (const auto& kit : kits) if (rule->accepts(*kit)) got.push_back(kit);
        return got;
    }
    shared_ptr<Kit> build() const {
        auto kit = make_shared<Kit>(0, 0, 0, 0);
        for (int before = -1; kit->total() != before;) {
            before = kit->total();
            rule->lift(*kit);
        }
        return rule->accepts(*kit) ? kit : nullptr;
    }
};

// ---- The program around your classes. ----
class NoFewer : public Rule {
    string a, b;

public:
    NoFewer(const string& a, const string& b) : a(a), b(b) {}
    bool accepts(const Kit& kit) const override { return kit.get(a) >= kit.get(b); }
    void lift(Kit& kit) const override { kit.set(a, max(kit.get(a), kit.get(b))); }
};

void show(const shared_ptr<Kit>& kit) {
    if (!kit) { cout << "none\n"; return; }
    cout << kit->get("plates") << " " << kit->get("spoons") << " " << kit->get("cups") << " " << kit->get("bowls") << "\n";
    kit->set("plates", kit->get("plates") + 1);
}

int main() {
    int q, n;
    cin >> q;
    map<string, shared_ptr<Rule>> rules;
    map<string, shared_ptr<KitDesk>> desks;
    vector<string> names;
    vector<shared_ptr<Kit>> shelf;
    auto place = [&](const string& name) { return shelf[find(names.begin(), names.end(), name) - names.begin()]; };
    while (q--) {
        string word, name, x, y;
        cin >> word >> name;
        shared_ptr<Rule> made;
        if (word == "atleast") { cin >> x >> n; made = make_shared<AtLeast>(x, n); }
        else if (word == "atmost") { cin >> x >> n; made = make_shared<AtMost>(x, n); }
        else if (word == "every") {
            vector<shared_ptr<Rule>> parts;
            for (cin >> n; n > 0; n--) cin >> x, parts.push_back(rules[x]);
            made = make_shared<Every>(parts);
        } else if (word == "when") { cin >> x >> n >> y; made = make_shared<When>(x, n, rules[y]); }
        else if (word == "nofewer") { cin >> x >> y; made = make_shared<NoFewer>(x, y); }
        else if (word == "kit") {
            int a, b, c, d;
            cin >> a >> b >> c >> d;
            names.push_back(name);
            shelf.push_back(make_shared<Kit>(a, b, c, d));
        } else if (word == "check") { cin >> x; cout << (desks[name]->check(*place(x)) ? "yes\n" : "no\n"); }
        else if (word == "filter") {
            string line;
            for (const auto& kit : desks[name]->filter(shelf))
                for (size_t i = 0; i < shelf.size(); i++)
                    if (shelf[i] == kit) line += (line.empty() ? "" : " ") + names[i];
            cout << (line.empty() ? "-" : line) << "\n";
        } else if (word == "build") show(desks[name]->build());
        else {
            cin >> x;
            auto kit = place(x)->copy();
            rules[name]->lift(*kit);
            show(kit);
        }
        if (made) {
            rules[name] = made;
            desks[name] = make_shared<KitDesk>(made);
        }
    }
}
