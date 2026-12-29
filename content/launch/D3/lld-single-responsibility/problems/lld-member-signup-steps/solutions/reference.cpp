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
    size_t least;

public:
    explicit NameRule(int least) : least(least) {}
    string problem(const Form& form) const override { return form.name.size() < least ? "short" : ""; }
};

class AgeRule : public Rule {
    int least, most;

public:
    AgeRule(int least, int most) : least(least), most(most) {}
    string problem(const Form& form) const override {
        if (form.age < least) return "young";
        return form.age > most ? "old" : "";
    }
};

class MemberBook {
    map<string, Form> forms;

public:
    bool has(const string& name) const { return forms.count(name) > 0; }
    int add(const Form& form) {
        forms[form.name] = form;
        return forms.size();
    }
    int count() const { return forms.size(); }
};

struct LateStep {
    shared_ptr<Step> step;
    int number;
    Form form;
    bool works() const {
        try {
            step->run(number, form);
            return true;
        } catch (const runtime_error&) {
            return false;
        }
    }
};

class SignUp {
    shared_ptr<MemberBook> book;
    shared_ptr<Audit> audit;
    vector<shared_ptr<Rule>> rules;
    vector<shared_ptr<Step>> steps;
    vector<LateStep> waiting;

    string problems(const Form& form) const {
        string words;
        for (const auto& rule : rules) {
            string word = rule->problem(form);
            if (!word.empty()) words += " " + word;
        }
        if (book->has(form.name)) words += " taken";
        return words;
    }
    void note(const string& line) {
        try {
            audit->write(line);
        } catch (const runtime_error&) {
            // a lost line must not stop a sign-up
        }
    }

public:
    SignUp(shared_ptr<MemberBook> book, shared_ptr<Audit> audit) : book(move(book)), audit(move(audit)) {}
    void addRule(shared_ptr<Rule> rule) { rules.push_back(move(rule)); }
    void addStep(shared_ptr<Step> step) { steps.push_back(move(step)); }
    string join(const Form& form) {
        string words = problems(form);
        if (!words.empty()) {
            note("refuse " + form.name + words);
            return "refused" + words;
        }
        int number = book->add(form);
        note("join " + form.name + " " + to_string(number));
        string late;
        for (const auto& step : steps) {
            LateStep work{step, number, form};
            if (work.works()) continue;
            note("late " + step->name() + " " + form.name);
            waiting.push_back(work);
            late += " " + step->name();
        }
        return "member " + to_string(number) + (late.empty() ? "" : " late" + late);
    }
    int retry() {
        vector<LateStep> still;
        for (const auto& work : waiting) {
            if (work.works()) note("done " + work.step->name() + " " + work.form.name);
            else still.push_back(work);
        }
        int done = waiting.size() - still.size();
        waiting = still;
        return done;
    }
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
