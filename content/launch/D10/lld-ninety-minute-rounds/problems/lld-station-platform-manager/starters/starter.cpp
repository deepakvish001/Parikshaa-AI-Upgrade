#include <bits/stdc++.h>
using namespace std;

struct Listener {
    virtual ~Listener() = default;
    virtual void hear(const string& train, const string& text) = 0;
};

class Station {
public:
    explicit Station(int gap) {} // TODO
    bool addPlatform(const string& name, int coaches) { return false; }
    void addListener(shared_ptr<Listener> listener) {}
    string plan(const string& train, int coaches, int arrival, int departure) { return ""; }
    string delay(const string& train, int minutes) { return ""; }
    bool cancel(const string& train) { return false; }
    string platformOf(const string& train) const { return ""; }
    vector<string> board(const string& platform) const { return {}; }
    vector<string> conflicts(const string& platform, int arrival, int departure) const { return {}; }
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
