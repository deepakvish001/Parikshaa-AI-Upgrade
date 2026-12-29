#include <bits/stdc++.h>
using namespace std;

class Coach {
public:
    Coach(string name, int seats) {} // TODO
    virtual ~Coach() = default;
    virtual vector<string> describe() const { return {}; }
    virtual bool change(const string& key, int value) { return false; }
    string card() const { return ""; }
};

class SleeperCoach : public Coach {
public:
    SleeperCoach(string name, int seats, int berths) : Coach(name, seats) {}
    vector<string> describe() const override { return {}; }
    bool change(const string& key, int value) override { return false; }
};

class AcCoach : public SleeperCoach {
public:
    AcCoach(string name, int seats, int berths, int degrees) : SleeperCoach(name, seats, berths) {}
    vector<string> describe() const override { return {}; }
    bool change(const string& key, int value) override { return false; }
};

// ---- The program around your classes. ----
class RoyalCoach : public AcCoach {
    int lamps;

public:
    RoyalCoach(string name, int seats, int berths, int degrees, int lamps)
        : AcCoach(name, seats, berths, degrees), lamps(lamps) {}
    vector<string> describe() const override {
        vector<string> lines = AcCoach::describe();
        lines.push_back("lamps:" + to_string(lamps));
        return lines;
    }

    bool change(const string& key, int value) override {
        if (key != "lamps") return AcCoach::change(key, value);
        if (value < 1 || value > 9) return false;
        lamps = value;
        return true;
    }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Coach>> train;
    while (q--) {
        string word, name, key;
        int a, b, c, d;
        cin >> word >> name;
        if (word == "coach") { cin >> a; train[name] = make_shared<Coach>(name, a); }
        else if (word == "sleeper") { cin >> a >> b; train[name] = make_shared<SleeperCoach>(name, a, b); }
        else if (word == "ac") { cin >> a >> b >> c; train[name] = make_shared<AcCoach>(name, a, b, c); }
        else if (word == "royal") { cin >> a >> b >> c >> d; train[name] = make_shared<RoyalCoach>(name, a, b, c, d); }
        else if (word == "change") { cin >> key >> a; cout << (train[name]->change(key, a) ? "yes" : "no") << "\n"; }
        else if (word == "card") cout << train[name]->card() << "\n";
        else {
            string text;
            for (const string& one : train[name]->describe()) text += (text.empty() ? "" : " ") + one;
            cout << text << "\n";
        }
    }
}
