#include <bits/stdc++.h>
using namespace std;

struct Validator {
    virtual ~Validator() = default;
    virtual string problem(const string& text) = 0;
};

class MinLength : public Validator {
public:
    explicit MinLength(int least) {} // TODO
    string problem(const string& text) override { return ""; }
};

class OnlyDigits : public Validator {
public:
    string problem(const string& text) override { return ""; }
};

class OneOf : public Validator {
public:
    explicit OneOf(const vector<string>& words) {}
    string problem(const string& text) override { return ""; }
};

class Form {
public:
    void addRule(const string& field, shared_ptr<Validator> validator) {}
    vector<string> check(const map<string, string>& values) { return {}; }
};

// ---- The program around your classes. ----
class Fresh : public Validator {
    set<string> seen;

public:
    string problem(const string& text) override { return seen.insert(text).second ? "" : "used"; }
};

int main() {
    int q, k;
    cin >> q;
    Form form;
    auto fresh = make_shared<Fresh>();
    map<string, string> values;
    vector<string> words;
    while (q--) {
        string name, field;
        cin >> name;
        if (name == "new") form = Form();
        else if (name == "min") { cin >> field >> k; form.addRule(field, make_shared<MinLength>(k)); }
        else if (name == "digits") { cin >> field; form.addRule(field, make_shared<OnlyDigits>()); }
        else if (name == "oneof") {
            cin >> field >> k;
            words.resize(k);
            for (auto& word : words) cin >> word;
            form.addRule(field, make_shared<OneOf>(words));
        }
        else if (name == "extra") { cin >> field; words.push_back(field); }
        else if (name == "fresh") { cin >> field; form.addRule(field, fresh); }
        else if (name == "set") { cin >> field; cin >> values[field]; }
        else if (name == "clear") values.clear();
        else {
            string line;
            for (const auto& part : form.check(values)) line += (line.empty() ? "" : " ") + part;
            cout << (line.empty() ? "-" : line) << "\n";
        }
    }
}
