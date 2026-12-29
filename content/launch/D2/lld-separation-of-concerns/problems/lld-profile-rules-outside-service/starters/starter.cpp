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
public:
    NameRule(int least, int most) {} // TODO
    string problem(const Profile& profile) const override { return ""; }
};

class AgeRule : public Rule {
public:
    explicit AgeRule(int least) {}
    string problem(const Profile& profile) const override { return ""; }
};

class ProfileService {
    // The old service: its rules are written inside save.
    shared_ptr<ProfileStore> store;

public:
    ProfileService(const vector<shared_ptr<Rule>>& rules, shared_ptr<ProfileStore> store) : store(store) {}
    vector<string> check(const Profile& profile) const { return {}; }
    vector<string> save(const Profile& profile) {
        if (profile.name.size() < 4) return {"short-name"};
        if (profile.name.size() > 12) return {"long-name"};
        if (profile.age < 21) return {"too-young"};
        store->put(profile);
        return {};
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
