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
    map<string, int> values;

public:
    void update(vector<Change>& changes) override {
        for (const auto& c : changes) values[c.part] = c.value;
    }
    vector<string> lines() const {
        vector<string> out;
        for (const auto& [part, value] : values) out.push_back(part + "=" + to_string(value));
        return out;
    }
};

class Station {
    struct Reader {
        Display* display;
        set<string> parts;
    };
    map<string, int> values;
    vector<Reader> readers;

    vector<Reader>::iterator at(Display* display) {
        return find_if(readers.begin(), readers.end(), [&](const Reader& r) { return r.display == display; });
    }

public:
    void subscribe(Display* display, const vector<string>& parts) {
        if (at(display) == readers.end()) readers.push_back({display, {}});
        at(display)->parts.insert(parts.begin(), parts.end());
    }
    void unsubscribe(Display* display, const vector<string>& parts) {
        auto reader = at(display);
        if (reader == readers.end()) return;
        for (const auto& part : parts) reader->parts.erase(part);
        if (reader->parts.empty()) readers.erase(reader);
    }
    int measure(const map<string, int>& readings) {
        vector<Change> changed;
        for (const auto& [part, value] : readings) {
            auto known = values.find(part);
            if (known == values.end() || known->second != value) changed.push_back({part, value});
            values[part] = value;
        }
        int told = 0;
        for (auto& reader : readers) {
            vector<Change> news;
            for (const auto& c : changed) if (reader.parts.count(c.part)) news.push_back(c);
            if (news.empty()) continue;
            reader.display->update(news);
            told++;
        }
        return told;
    }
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
