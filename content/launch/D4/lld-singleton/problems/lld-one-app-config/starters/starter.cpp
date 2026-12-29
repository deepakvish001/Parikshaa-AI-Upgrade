#include <bits/stdc++.h>
using namespace std;

class AppConfig {
public:
    static AppConfig& getInstance() { return *new AppConfig(); } // TODO
    void set(const string& key, const string& value) {}
    string get(const string& key) const { return ""; }
    int count() const { return 0; }
};

// ---- The program around your classes. ----
map<string, AppConfig*> desks;

AppConfig& configOf(const string& desk) {
    auto it = desks.find(desk);
    if (it == desks.end()) it = desks.emplace(desk, &AppConfig::getInstance()).first;
    return *it->second;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        string name, desk, a, b;
        cin >> name >> desk;
        AppConfig& config = configOf(desk);
        if (name == "set") { cin >> a >> b; config.set(a, b); }
        else if (name == "get") { cin >> a; cout << config.get(a) << "\n"; }
        else if (name == "count") cout << config.count() << "\n";
        else { cin >> a; cout << (&config == &configOf(a) ? "yes" : "no") << "\n"; }
    }
}
