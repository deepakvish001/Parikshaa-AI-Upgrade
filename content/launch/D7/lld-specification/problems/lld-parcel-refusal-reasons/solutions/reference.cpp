#include <bits/stdc++.h>
using namespace std;

class Parcel {
    map<string, int> facts;

public:
    Parcel(int weight, int length, int value)
        : facts{{"weight", weight}, {"length", length}, {"value", value}} {}
    int get(const string& field) const { return facts.at(field); }
};

struct Rule {
    virtual ~Rule() = default;
    virtual vector<string> reasons(const Parcel& parcel) const = 0;
};

void addOnce(vector<string>& words, const vector<string>& more) {
    for (const auto& word : more)
        if (find(words.begin(), words.end(), word) == words.end()) words.push_back(word);
}

class AtMost : public Rule {
    string field;
    int limit;
    string reason;

public:
    AtMost(const string& field, int limit, const string& reason)
        : field(field), limit(limit), reason(reason) {}
    vector<string> reasons(const Parcel& parcel) const override {
        if (parcel.get(field) <= limit) return {};
        return {reason};
    }
};

class Every : public Rule {
    vector<shared_ptr<Rule>> rules;

public:
    Every(const vector<shared_ptr<Rule>>& rules) : rules(rules) {}
    vector<string> reasons(const Parcel& parcel) const override {
        vector<string> words;
        for (const auto& rule : rules) addOnce(words, rule->reasons(parcel));
        return words;
    }
};

class OneOf : public Rule {
    vector<shared_ptr<Rule>> rules;

public:
    OneOf(const vector<shared_ptr<Rule>>& rules) : rules(rules) {}
    vector<string> reasons(const Parcel& parcel) const override {
        vector<string> words;
        for (const auto& rule : rules) {
            auto part = rule->reasons(parcel);
            if (part.empty()) return {};
            addOnce(words, part);
        }
        return words;
    }
};

class Not : public Rule {
    shared_ptr<Rule> rule;
    string reason;

public:
    Not(shared_ptr<Rule> rule, const string& reason) : rule(move(rule)), reason(reason) {}
    vector<string> reasons(const Parcel& parcel) const override {
        if (!rule->reasons(parcel).empty()) return {};
        return {reason};
    }
};

// ---- The program around your classes. ----
struct Notice : public Rule {
    vector<string> board;
    vector<string> reasons(const Parcel&) const override { return board; }
};

int main() {
    int q;
    cin >> q;
    Parcel parcel(0, 0, 0);
    map<string, shared_ptr<Rule>> rules;
    map<string, shared_ptr<Notice>> notices;
    while (q--) {
        string word, name, other, reason;
        int n;
        cin >> word;
        if (word == "parcel") {
            int weight, length, value;
            cin >> weight >> length >> value;
            parcel = Parcel(weight, length, value);
            continue;
        }
        cin >> name;
        if (word == "most") {
            cin >> other >> n >> reason;
            rules[name] = make_shared<AtMost>(other, n, reason);
        } else if (word == "every" || word == "oneof") {
            vector<shared_ptr<Rule>> parts;
            for (cin >> n; n > 0; n--) cin >> other, parts.push_back(rules[other]);
            if (word == "every") rules[name] = make_shared<Every>(parts);
            else rules[name] = make_shared<OneOf>(parts);
        } else if (word == "not") {
            cin >> other >> reason;
            rules[name] = make_shared<Not>(rules[other], reason);
        } else if (word == "notice") {
            rules[name] = notices[name] = make_shared<Notice>();
        } else if (word == "put") {
            cin >> reason;
            notices[name]->board.push_back(reason);
        } else if (word == "wipe") {
            notices[name]->board.clear();
        } else {
            auto answer = rules[name]->reasons(parcel);
            if (answer.empty()) answer.push_back("-");
            for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
            cout << "\n";
        }
    }
}
