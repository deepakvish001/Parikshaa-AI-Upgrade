#include <bits/stdc++.h>
using namespace std;

struct Profile {
    string name;
    int age;
    string city;
};

struct Rule {
    virtual ~Rule() = default;
    virtual string problem(const Profile& profile) const = 0;
};

struct ProfileStore {
    virtual ~ProfileStore() = default;
    virtual void put(const Profile& profile) = 0;
};

class NameRule : public Rule {
    int least, most;

public:
    NameRule(int least, int most) : least(least), most(most) {}
    string problem(const Profile& profile) const override {
        int letters = (int)profile.name.size();
        if (letters < least) return "short-name";
        return letters > most ? "long-name" : "";
    }
};

class AgeRule : public Rule {
    int least;

public:
    explicit AgeRule(int least) : least(least) {}
    string problem(const Profile& profile) const override { return profile.age < least ? "too-young" : ""; }
};

class ProfileService {
    vector<shared_ptr<Rule>> rules;
    shared_ptr<ProfileStore> store;

public:
    ProfileService(const vector<shared_ptr<Rule>>& rules, shared_ptr<ProfileStore> store)
        : rules(rules), store(move(store)) {}
    vector<string> check(const Profile& profile) const {
        vector<string> problems;
        for (const auto& rule : rules) {
            string word = rule->problem(profile);
            if (!word.empty()) problems.push_back(word);
        }
        return problems;
    }
    vector<string> save(const Profile& profile) {
        vector<string> problems = check(profile);
        if (problems.empty()) store->put(profile);
        return problems;
    }
};

// ---- The program around your classes. ----
class CityRule : public Rule {
    string city;

public:
    explicit CityRule(string city) : city(move(city)) {}
    string problem(const Profile& profile) const override { return profile.city == city ? "" : "wrong-city"; }
};

struct CountingStore : ProfileStore {
    int puts = 0;
    string last = "-";
    void put(const Profile& profile) override {
        puts++;
        last = profile.name;
    }
};

int main() {
    auto store = make_shared<CountingStore>();
    vector<shared_ptr<Rule>> rules;
    auto service = make_unique<ProfileService>(rules, store);
    int q, a, b;
    cin >> q;
    while (q--) {
        string name, word;
        cin >> name;
        if (name == "name") { cin >> a >> b; rules.push_back(make_shared<NameRule>(a, b)); }
        else if (name == "age") { cin >> a; rules.push_back(make_shared<AgeRule>(a)); }
        else if (name == "city") { cin >> word; rules.push_back(make_shared<CityRule>(word)); }
        else if (name == "clear") rules.clear();
        else if (name == "open") service = make_unique<ProfileService>(rules, store);
        else if (name == "stored") cout << store->puts << " " << store->last << "\n";
        else {
            Profile profile;
            cin >> profile.name >> profile.age >> profile.city;
            vector<string> problems = name == "check" ? service->check(profile) : service->save(profile);
            if (problems.empty()) problems.push_back("ok");
            for (size_t i = 0; i < problems.size(); i++) cout << (i ? " " : "") << problems[i];
            cout << "\n";
        }
    }
}
