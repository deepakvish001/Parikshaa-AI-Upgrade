#include <bits/stdc++.h>
using namespace std;

struct Clock {
    virtual ~Clock() = default;
    virtual int now() const = 0;
};

class Drive {
public:
    explicit Drive(const Clock& clock) {} // TODO
    bool openSpace(const string& user, const string& folder) { return false; }
    bool addFolder(const string& user, const string& item, const string& folder) { return false; }
    bool addFile(const string& user, const string& item, const string& folder) { return false; }
    bool share(const string& user, const string& item, const string& other, const string& right) { return false; }
    bool move(const string& user, const string& item, const string& folder) { return false; }
    bool remove(const string& user, const string& item) { return false; }
    bool can(const string& user, const string& item, const string& right) const { return false; }
    vector<string> namesIn(const string& user, const string& folder) const { return {}; }
    string makeLink(const string& user, const string& item, const string& right, int minutes) { return ""; }
    bool cutLink(const string& user, const string& link) { return false; }
    bool canByLink(const string& link, const string& item, const string& right) const { return false; }
};

// ---- The program around your classes. ----
struct HandClock : Clock {
    int minute = 0;
    int now() const override { return minute; }
};

int main() {
    int q;
    cin >> q;
    HandClock clock;
    map<string, unique_ptr<Drive>> drives;
    drives["main"] = make_unique<Drive>(clock);
    Drive* d = drives["main"].get();
    while (q--) {
        string name, a, b, c, e;
        cin >> name >> a;
        if (name == "drive") {
            if (!drives.count(a)) drives[a] = make_unique<Drive>(clock);
            d = drives[a].get();
            continue;
        }
        if (name == "pass") {
            clock.minute += stoi(a);
            continue;
        }
        cin >> b;
        if (name == "names") {
            string line;
            for (auto& each : d->namesIn(a, b)) line += (line.empty() ? "" : " ") + each;
            cout << (line.empty() ? "-" : line) << "\n";
            continue;
        }
        if (name != "space" && name != "remove" && name != "cut") cin >> c;
        if (name == "share" || name == "link") cin >> e;
        if (name == "link") {
            string made = d->makeLink(a, b, c, stoi(e));
            cout << (made.empty() ? "denied" : made) << "\n";
            continue;
        }
        bool ok = name == "space" ? d->openSpace(a, b) : name == "folder" ? d->addFolder(a, b, c)
                : name == "file" ? d->addFile(a, b, c) : name == "share" ? d->share(a, b, c, e)
                : name == "move" ? d->move(a, b, c) : name == "remove" ? d->remove(a, b)
                : name == "can" ? d->can(a, b, c) : name == "cut" ? d->cutLink(a, b) : d->canByLink(a, b, c);
        cout << (ok ? "yes" : "no") << "\n";
    }
}
