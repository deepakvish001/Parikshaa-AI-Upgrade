#include <bits/stdc++.h>
using namespace std;

struct Listener {
    virtual ~Listener() = default;
    virtual void hear(const string& train, const string& text) = 0;
};

struct Train {
    string name;
    int coaches, arrival, departure;
    string platform; // empty while it waits
};

class Station {
    int gap;
    vector<pair<string, int>> platforms;
    map<string, Train> trains;
    vector<string> line;
    vector<shared_ptr<Listener>> listeners;
    vector<pair<string, string>> texts;

    vector<Train> on(const string& platform) const {
        vector<Train> found;
        for (const auto& t : trains)
            if (!platform.empty() && t.second.platform == platform) found.push_back(t.second);
        sort(found.begin(), found.end(), [](const Train& a, const Train& b) { return a.arrival < b.arrival; });
        return found;
    }

    bool leaveLine(const string& name) {
        auto it = std::find(line.begin(), line.end(), name);
        if (it == line.end()) return false;
        line.erase(it);
        return true;
    }

    // Try the platform it had, then all of them; else the end of the line.
    void seat(Train& train) {
        string old = train.platform;
        bool waited = leaveLine(train.name);
        train.platform = "";
        auto tryAll = [&](bool onlyOld) {
            for (const auto& p : platforms)
                if (train.platform.empty() && (!onlyOld || p.first == old) && train.coaches <= p.second &&
                    conflicts(p.first, train.arrival, train.departure).empty())
                    train.platform = p.first;
        };
        tryAll(true);
        tryAll(false);
        if (train.platform.empty()) {
            line.push_back(train.name);
            if (!waited) texts.push_back({train.name, "waits"});
        } else if (train.platform != old) {
            texts.push_back({train.name, "platform " + train.platform});
        }
    }

    // Every train in the line once; those that stay keep their order.
    void settle() {
        vector<string> now = line;
        for (const auto& name : now) seat(trains.at(name));
    }

    void speak() {
        vector<pair<string, string>> now;
        now.swap(texts);
        for (const auto& t : now)
            for (const auto& listener : listeners) listener->hear(t.first, t.second);
    }

public:
    explicit Station(int gap) : gap(gap) {}
    bool addPlatform(const string& name, int coaches) {
        for (const auto& p : platforms)
            if (p.first == name) return false;
        platforms.push_back({name, coaches});
        settle();
        speak();
        return true;
    }
    void addListener(shared_ptr<Listener> listener) { listeners.push_back(move(listener)); }
    string plan(const string& name, int coaches, int arrival, int departure) {
        if (trains.count(name)) return "known";
        trains[name] = {name, coaches, arrival, departure, ""};
        seat(trains[name]);
        speak();
        return platformOf(name);
    }
    string delay(const string& name, int minutes) {
        auto it = trains.find(name);
        if (it == trains.end()) return "unknown";
        texts.push_back({name, "late " + to_string(minutes)});
        it->second.arrival += minutes;
        it->second.departure += minutes;
        seat(it->second);
        settle();
        speak();
        return platformOf(name);
    }
    bool cancel(const string& name) {
        if (!trains.erase(name)) return false;
        leaveLine(name);
        texts.push_back({name, "cancelled"});
        settle();
        speak();
        return true;
    }
    string platformOf(const string& name) const {
        auto it = trains.find(name);
        if (it == trains.end()) return "unknown";
        return it->second.platform.empty() ? "wait" : it->second.platform;
    }
    vector<string> board(const string& platform) const {
        vector<string> rows;
        for (const auto& t : on(platform))
            rows.push_back(t.name + ":" + to_string(t.arrival) + "-" + to_string(t.departure));
        return rows;
    }
    vector<string> conflicts(const string& platform, int arrival, int departure) const {
        vector<string> names;
        for (const auto& t : on(platform))
            if (arrival < t.departure + gap && t.arrival < departure + gap) names.push_back(t.name);
        return names;
    }
};

// ---- The program around your classes. ----
struct Speaker : Listener {
    string name;
    explicit Speaker(const string& name) : name(name) {}
    void hear(const string& train, const string& text) override { cout << name << ": " << train << " " << text << "\n"; }
};

struct Screen : Listener {
    string name;
    const Station& station;
    Screen(const string& name, const Station& station) : name(name), station(station) {}
    void hear(const string& train, const string&) override {
        cout << name << ": " << train << " at " << station.platformOf(train) << "\n";
    }
};

string say(bool b) { return b ? "yes" : "no"; }

string say(const vector<string>& rows) {
    string text;
    for (const auto& x : rows) text += (text.empty() ? "" : " ") + x;
    return text.empty() ? "-" : text;
}

int main() {
    int q;
    cin >> q;
    unique_ptr<Station> station;
    while (q--) {
        string name, a, r;
        int x, y, z;
        cin >> name >> a;
        if (name == "station") { station = make_unique<Station>(stoi(a)); continue; }
        if (name == "speaker") { station->addListener(make_shared<Speaker>(a)); continue; }
        if (name == "screen") { station->addListener(make_shared<Screen>(a, *station)); continue; }
        if (name == "platform") { cin >> x; r = say(station->addPlatform(a, x)); }
        else if (name == "plan") { cin >> x >> y >> z; r = station->plan(a, x, y, z); }
        else if (name == "delay") { cin >> x; r = station->delay(a, x); }
        else if (name == "cancel") r = say(station->cancel(a));
        else if (name == "where") r = station->platformOf(a);
        else if (name == "board") r = say(station->board(a));
        else { cin >> x >> y; r = say(station->conflicts(a, x, y)); }
        cout << r << "\n";
    }
}
