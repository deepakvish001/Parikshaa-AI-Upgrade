#include <bits/stdc++.h>
using namespace std;

class Ticket {
    map<string, int> fields;

public:
    explicit Ticket(map<string, int> fields) : fields(move(fields)) {}
    bool has(const string& field) const { return fields.count(field) > 0; }
    int get(const string& field) const { return fields.at(field); }
};

struct Operator {
    virtual ~Operator() = default;
    virtual bool holds(int value, int number) const = 0;
};

struct Condition {
    string field;
    shared_ptr<Operator> op;
    int number;
    bool holdsFor(const Ticket& ticket) const {
        return ticket.has(field) && op->holds(ticket.get(field), number);
    }
};

struct LoadedRule {
    string name;
    int priority;
    string person;
    vector<Condition> conditions;
    bool fits(const Ticket& ticket) const {
        return all_of(conditions.begin(), conditions.end(),
                      [&](const Condition& c) { return c.holdsFor(ticket); });
    }
};

class RuleTable {
    map<string, shared_ptr<Operator>> operators;
    vector<LoadedRule> rules;  // highest priority first, then as loaded

public:
    void addOperator(const string& word, shared_ptr<Operator> op) { operators[word] = move(op); }

    string load(const string& text) {
        istringstream in(text);
        LoadedRule rule;
        in >> rule.name >> rule.priority >> rule.person;
        string field, word;
        int number;
        while (in >> field >> word >> number) {
            auto known = operators.find(word);
            if (known == operators.end()) return "refused";
            rule.conditions.push_back({field, known->second, number});
        }
        auto old = find_if(rules.begin(), rules.end(),
                           [&](const LoadedRule& r) { return r.name == rule.name; });
        bool replaced = old != rules.end();
        if (replaced) rules.erase(old);
        auto at = find_if(rules.begin(), rules.end(),
                          [&](const LoadedRule& r) { return r.priority < rule.priority; });
        rules.insert(at, move(rule));
        return replaced ? "replaced" : "added";
    }

    string decide(const Ticket& ticket) const {
        for (const auto& rule : rules)
            if (rule.fits(ticket)) return rule.person;
        return "nobody";
    }
};

// ---- The program around your classes. ----
class Kind : public Operator {
    string kind;

public:
    explicit Kind(string kind) : kind(move(kind)) {}
    bool holds(int value, int number) const override {
        if (kind == "atleast") return value >= number;
        if (kind == "atmost") return value <= number;
        return kind == "equal" ? value == number : value % number == 0;
    }
};

int main() {
    string row, word, name, kind;
    getline(cin, row);
    int q = stoi(row);
    map<string, RuleTable> tables;
    string now = "a";
    while (q--) {
        getline(cin, row);
        istringstream in(row);
        in >> word;
        if (word == "use") in >> now;
        else if (word == "op") {
            in >> name >> kind;
            tables[now].addOperator(name, make_shared<Kind>(kind));
        } else if (word == "load") cout << tables[now].load(row.substr(5)) << "\n";
        else {
            map<string, int> fields;
            int value;
            while (in >> name >> value) fields[name] = value;
            cout << tables[now].decide(Ticket(fields)) << "\n";
        }
    }
}
