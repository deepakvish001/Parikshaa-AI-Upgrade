#include <bits/stdc++.h>
using namespace std;

struct RuleError : runtime_error {
    int place;
    string reason;
    RuleError(int place, const string& reason)
        : runtime_error(to_string(place) + " " + reason), place(place), reason(reason) {}
};

struct Helper {
    virtual ~Helper() = default;
    virtual int inputs() const = 0;
    virtual long long answer(const vector<long long>& values) = 0;
};

using Variables = map<string, long long>;

struct Rule {
    virtual ~Rule() = default;
    virtual long long value(const Variables& variables) const = 0;
};

class RuleBook {
public:
    void addHelper(const string& name, shared_ptr<Helper> helper) {} // TODO
    shared_ptr<Rule> read(const string& text) { throw RuleError(1, "unexpected"); }
};

// ---- The program around your classes. ----
class Ready : public Helper {
    string kind;
    long long now = 0;

public:
    explicit Ready(string kind) : kind(move(kind)) {}
    int inputs() const override { return kind == "tick" ? 0 : kind == "twice" ? 1 : kind == "max" ? 2 : 3; }
    long long answer(const vector<long long>& values) override {
        if (kind == "tick") return ++now;
        if (kind == "twice") return 2 * values[0];
        vector<long long> sorted = values;
        sort(sorted.begin(), sorted.end());
        return sorted[1];
    }
};

int main() {
    int q;
    cin >> q;
    map<string, RuleBook> books;
    map<string, shared_ptr<Rule>> rules;
    Variables variables;
    while (q--) {
        string name, a, b, rest;
        long long number;
        cin >> name >> a;
        try {
            if (name == "helper") { cin >> b >> rest; books[a].addHelper(b, make_shared<Ready>(rest)); }
            else if (name == "set") { cin >> number; variables[a] = number; }
            else if (name == "drop") variables.erase(a);
            else if (name == "rule") {
                cin >> b;
                getline(cin >> ws, rest);
                auto rule = books[b].read(rest);
                rules[a] = rule;
                cout << "ok\n";
            } else if (rules.count(a)) {
                number = rules[a]->value(variables);
                cout << number << "\n";
            } else cout << "none\n";
        } catch (const RuleError& error) {
            cout << error.place << " " << error.reason << "\n";
        }
    }
}
