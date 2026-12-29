#include <bits/stdc++.h>
using namespace std;

class AppConfig {
    map<string, string> values;
    AppConfig() = default;

public:
    AppConfig(const AppConfig&) = delete;
    AppConfig& operator=(const AppConfig&) = delete;

    static AppConfig& getInstance() {
        static AppConfig one;
        return one;
    }
    void set(const string& key, const string& value) { values[key] = value; }
    string get(const string& key) const {
        auto it = values.find(key);
        return it == values.end() ? "none" : it->second;
    }
    int count() const { return (int)values.size(); }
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
