#include <bits/stdc++.h>
using namespace std;

struct Change {
    string part;
    int value;
};

struct Display {
    virtual ~Display() = default;
    virtual void update(vector<Change>& changes) = 0;
};

// The program keeps every display alive, so plain pointers are safe here.
class Screen : public Display {
public:
    void update(vector<Change>& changes) override {} // TODO
    vector<string> lines() const { return {}; }
};

class Station {
public:
    void subscribe(Display* display, const vector<string>& parts) {}
    void unsubscribe(Display* display, const vector<string>& parts) {}
    int measure(const map<string, int>& readings) { return 0; }
};

// ---- The program around your classes. ----
class Tape : public Display {
    string name;
    vector<string>& log;

public:
    Tape(string name, vector<string>& log) : name(move(name)), log(log) {}
    void update(vector<Change>& changes) override {
        string text;
        for (const auto& c : changes) text += (text.empty() ? "" : ",") + c.part + "=" + to_string(c.value);
        log.push_back(name + "[" + text + "]");
        changes.clear();
    }
};

int main() {
    int q, k;
    cin >> q;
    Station station;
    map<string, unique_ptr<Display>> displays;
    vector<string> log, parts;
    map<string, int> readings;
    while (q--) {
        string command, name, part;
        cin >> command;
        if (command == "measure") {
            for (cin >> k; k > 0; k--) { cin >> part; cin >> readings[part]; }
            log.clear();
            cout << station.measure(readings);
            for (const auto& line : log) cout << " " << line;
            cout << "\n";
            readings.clear();
            continue;
        }
        cin >> name;
        if (command == "screen") displays[name] = make_unique<Screen>();
        else if (command == "tape") displays[name] = make_unique<Tape>(name, log);
        else if (command == "show") {
            auto lines = dynamic_cast<Screen*>(displays[name].get())->lines();
            if (lines.empty()) cout << "-";
            for (size_t i = 0; i < lines.size(); i++) cout << (i ? " " : "") << lines[i];
            cout << "\n";
        } else {
            for (cin >> k; k > 0; k--) { cin >> part; parts.push_back(part); }
            if (command == "subscribe") station.subscribe(displays[name].get(), parts);
            else station.unsubscribe(displays[name].get(), parts);
            parts.clear();
        }
    }
}
