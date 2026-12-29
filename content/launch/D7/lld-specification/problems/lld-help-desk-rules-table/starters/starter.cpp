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

class RuleTable {
public:
    void addOperator(const string& word, shared_ptr<Operator> op) {} // TODO
    string load(const string& text) { return ""; }
    string decide(const Ticket& ticket) const { return ""; }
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
