#include <bits/stdc++.h>
using namespace std;

struct Form {
    string name;
    int age;
    string plan;
};

struct Rule {
    virtual ~Rule() = default;
    virtual string problem(const Form& form) const = 0;
};

struct Step {
    virtual ~Step() = default;
    virtual string name() const = 0;
    virtual void run(int number, const Form& form) = 0;
};

struct Audit {
    virtual ~Audit() = default;
    virtual void write(const string& line) = 0;
};

class NameRule : public Rule {
public:
    explicit NameRule(int least) {} // TODO
    string problem(const Form& form) const override { return ""; }
};

class AgeRule : public Rule {
public:
    AgeRule(int least, int most) {}
    string problem(const Form& form) const override { return ""; }
};

class MemberBook {
public:
    bool has(const string& name) const { return false; }
    int add(const Form& form) { return 0; }
    int count() const { return 0; }
};

// The old sign-up: rules, members, steps and audit in one place.
class SignUp {
    shared_ptr<Audit> audit;
    vector<Form> members;
    vector<shared_ptr<Step>> steps;

public:
    SignUp(shared_ptr<MemberBook> book, shared_ptr<Audit> audit) : audit(move(audit)) {}
    void addRule(shared_ptr<Rule> rule) {} // the rules are still written into join
    void addStep(shared_ptr<Step> step) { steps.push_back(move(step)); }
    string join(const Form& form) {
        // rules
        if (form.name.size() < 3) {
            audit->write("refuse " + form.name + " short");
            return "refused short";
        }
        if (form.age < 12) {
            audit->write("refuse " + form.name + " young");
            return "refused young";
        }
        if (form.age > 80) {
            audit->write("refuse " + form.name + " old");
            return "refused old";
        }
        for (const auto& member : members) {
            if (member.name == form.name) {
                audit->write("refuse " + form.name + " taken");
                return "refused taken";
            }
        }
        // account
        members.push_back(form);
        int number = members.size();
        audit->write("join " + form.name + " " + to_string(number));
        // welcome
        for (auto& step : steps) step->run(number, form);
        return "member " + to_string(number);
    }

    int retry() { return 0; }
};

// ---- The program around your classes. ----
set<string> broken;

class PlanRule : public Rule {
    string plan;

public:
    explicit PlanRule(string plan) : plan(move(plan)) {}
    string problem(const Form& form) const override { return form.plan == plan ? "full" : ""; }
};

class LoudStep : public Step {
    string part;

public:
    explicit LoudStep(string part) : part(move(part)) {}
    string name() const override { return part; }
    void run(int number, const Form& form) override {
        if (broken.count(part)) throw runtime_error(part + " is down");
        cout << part << " " << form.name << " " << number << "\n";
    }
};

class LoudAudit : public Audit {
public:
    void write(const string& line) override {
        if (broken.count("audit")) throw runtime_error("audit is down");
        cout << "audit: " << line << "\n";
    }
};

int main() {
    int q, a, b;
    cin >> q;
    auto book = make_shared<MemberBook>();
    auto audit = make_shared<LoudAudit>();
    map<string, SignUp> desks;
    for (string desk : {"gate", "web"}) desks.emplace(desk, SignUp(book, audit));
    while (q--) {
        string name, first, word, plan;
        cin >> name;
        if (name == "members") {
            cout << book->count() << "\n";
            continue;
        }
        cin >> first;
        if (name == "rule") {
            cin >> word;
            if (word == "name") { cin >> a; desks.at(first).addRule(make_shared<NameRule>(a)); }
            else if (word == "age") { cin >> a >> b; desks.at(first).addRule(make_shared<AgeRule>(a, b)); }
            else { cin >> plan; desks.at(first).addRule(make_shared<PlanRule>(plan)); }
        } else if (name == "step") {
            cin >> word;
            desks.at(first).addStep(make_shared<LoudStep>(word));
        } else if (name == "break") {
            broken.insert(first);
        } else if (name == "mend") {
            broken.erase(first);
        } else if (name == "join") {
            cin >> word >> a >> plan;
            string answer = desks.at(first).join({word, a, plan});
            cout << answer << "\n";
        } else {
            int done = desks.at(first).retry();
            cout << done << "\n";
        }
    }
}
