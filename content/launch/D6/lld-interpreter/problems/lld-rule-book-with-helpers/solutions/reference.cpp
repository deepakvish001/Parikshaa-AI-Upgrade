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

using Part = shared_ptr<Rule>;

class Number : public Rule {
    long long number;

public:
    explicit Number(long long number) : number(number) {}
    long long value(const Variables&) const override { return number; }
};

class Variable : public Rule {
    string name;
    int place;

public:
    Variable(string name, int place) : name(move(name)), place(place) {}
    long long value(const Variables& variables) const override {
        auto it = variables.find(name);
        if (it == variables.end()) throw RuleError(place, "variable");
        return it->second;
    }
};

class Call : public Rule {
    shared_ptr<Helper> helper;
    vector<Part> parts;

public:
    Call(shared_ptr<Helper> helper, vector<Part> parts) : helper(move(helper)), parts(move(parts)) {}
    long long value(const Variables& variables) const override {
        vector<long long> values;
        for (const auto& part : parts) values.push_back(part->value(variables));
        return helper->answer(values);
    }
};

class And : public Rule {
    Part left, right;

public:
    And(Part left, Part right) : left(move(left)), right(move(right)) {}
    long long value(const Variables& v) const override { return left->value(v) != 0 && right->value(v) != 0; }
};

class Or : public Rule {
    Part left, right;

public:
    Or(Part left, Part right) : left(move(left)), right(move(right)) {}
    long long value(const Variables& v) const override { return left->value(v) != 0 || right->value(v) != 0; }
};

class Sum : public Rule {
    char sign;
    Part left, right;

public:
    Sum(char sign, Part left, Part right) : sign(sign), left(move(left)), right(move(right)) {}
    long long value(const Variables& variables) const override {
        long long a = left->value(variables);
        long long b = right->value(variables);
        switch (sign) {
            case '+': return a + b;
            case '-': return a - b;
            case '<': return a < b;
            case '>': return a > b;
            default: return a == b;
        }
    }
};

class WordReader {
    const vector<set<string>> levels = {{"or"}, {"and"}, {"<", ">", "="}, {"+", "-"}};
    vector<string> words;
    const map<string, shared_ptr<Helper>>& helpers;
    size_t at = 0;

    string peek() const { return at < words.size() ? words[at] : ""; }
    [[noreturn]] void fail() const { throw RuleError(int(at) + 1, "unexpected"); }
    void expect(const string& word) {
        if (peek() != word) fail();
        at++;
    }

    Part level(size_t k) {
        if (k == levels.size()) return piece();
        Part rule = level(k + 1);
        while (levels[k].count(peek())) {
            string sign = words[at++];
            Part right = level(k + 1);
            if (sign == "or") rule = make_shared<Or>(rule, right);
            else if (sign == "and") rule = make_shared<And>(rule, right);
            else rule = make_shared<Sum>(sign[0], rule, right);
        }
        return rule;
    }

    Part piece() {
        string word = peek();
        if (word == "(") {
            at++;
            Part rule = level(0);
            expect(")");
            return rule;
        }
        if (word.empty() || !isalnum(word[0]) || word == "and" || word == "or") fail();
        int place = int(++at);
        if (isdigit(word[0])) return make_shared<Number>(stoll(word));
        if (peek() == "(") return call(word, place);
        return make_shared<Variable>(word, place);
    }

    Part call(const string& name, int place) {
        auto it = helpers.find(name);
        if (it == helpers.end()) throw RuleError(place, "helper");
        vector<Part> parts;
        expect("(");
        if (peek() != ")") {
            parts.push_back(level(0));
            while (peek() == ",") {
                at++;
                parts.push_back(level(0));
            }
        }
        expect(")");
        if (int(parts.size()) != it->second->inputs()) throw RuleError(place, "inputs");
        return make_shared<Call>(it->second, parts);
    }

public:
    WordReader(const string& text, const map<string, shared_ptr<Helper>>& helpers) : helpers(helpers) {
        istringstream in(text);
        for (string word; in >> word;) words.push_back(word);
    }

    Part whole() {
        Part rule = level(0);
        if (at < words.size()) fail();
        return rule;
    }
};

class RuleBook {
    map<string, shared_ptr<Helper>> helpers;

public:
    void addHelper(const string& name, shared_ptr<Helper> helper) { helpers[name] = move(helper); }
    shared_ptr<Rule> read(const string& text) { return WordReader(text, helpers).whole(); }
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
