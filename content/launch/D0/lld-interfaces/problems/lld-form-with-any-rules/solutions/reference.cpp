#include <bits/stdc++.h>
using namespace std;

struct Validator {
    virtual ~Validator() = default;
    virtual string problem(const string& text) = 0;
};

class MinLength : public Validator {
    int least;

public:
    explicit MinLength(int least) : least(least) {}
    string problem(const string& text) override { return (int)text.size() < least ? "short" : ""; }
};

class OnlyDigits : public Validator {
public:
    string problem(const string& text) override {
        for (char letter : text) if (letter < '0' || letter > '9') return "not-digits";
        return "";
    }
};

class OneOf : public Validator {
    vector<string> words;

public:
    explicit OneOf(const vector<string>& words) : words(words) {}
    string problem(const string& text) override {
        return find(words.begin(), words.end(), text) != words.end() ? "" : "not-listed";
    }
};

class Form {
    vector<pair<string, shared_ptr<Validator>>> rules;

public:
    void addRule(const string& field, shared_ptr<Validator> validator) { rules.emplace_back(field, validator); }
    vector<string> check(const map<string, string>& values) {
        vector<string> found;
        for (auto& [field, validator] : rules) {
            auto at = values.find(field);
            string problem = validator->problem(at == values.end() ? "" : at->second);
            if (!problem.empty()) found.push_back(field + ":" + problem);
        }
        return found;
    }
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
