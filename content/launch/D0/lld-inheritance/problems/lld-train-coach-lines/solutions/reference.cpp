#include <bits/stdc++.h>
using namespace std;

class Coach {
    string name;
    int seatCount;

protected:
    int seats() const { return seatCount; }

public:
    Coach(string name, int seats) : name(move(name)), seatCount(seats) {}
    virtual ~Coach() = default;
    virtual vector<string> describe() const { return {"seats:" + to_string(seatCount)}; }
    virtual bool change(const string& key, int value) {
        if (key != "seats" || value < 1 || value > 100) return false;
        seatCount = value;
        return true;
    }
    string card() const {
        vector<string> lines = describe();
        string text = name + " " + to_string(lines.size());
        for (const string& one : lines) text += " " + one;
        return text;
    }
};

class SleeperCoach : public Coach {
    int berths;

public:
    SleeperCoach(string name, int seats, int berths) : Coach(move(name), seats), berths(berths) {}
    vector<string> describe() const override {
        vector<string> lines = Coach::describe();
        lines.push_back("berths:" + to_string(berths));
        return lines;
    }
    bool change(const string& key, int value) override {
        if (key == "berths") {
            if (value < 1 || value > seats()) return false;
            berths = value;
            return true;
        }
        if (key == "seats" && value < berths) return false;
        return Coach::change(key, value);
    }
};

class AcCoach : public SleeperCoach {
    int degrees;

public:
    AcCoach(string name, int seats, int berths, int degrees)
        : SleeperCoach(move(name), seats, berths), degrees(degrees) {}
    vector<string> describe() const override {
        vector<string> lines = SleeperCoach::describe();
        lines.push_back("degrees:" + to_string(degrees));
        return lines;
    }
    bool change(const string& key, int value) override {
        if (key != "degrees") return SleeperCoach::change(key, value);
        if (value < 16 || value > 30) return false;
        degrees = value;
        return true;
    }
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
