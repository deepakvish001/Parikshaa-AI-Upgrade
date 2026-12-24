#include <bits/stdc++.h>
using namespace std;

class SettingsLog {
    unordered_map<int, vector<pair<int, int>>> history;

public:
    int change(int setting, int time, int value) {
        auto& h = history[setting];
        int old = h.empty() ? -1 : h.back().second;
        h.push_back({time, value});  // viz: change
        return old;
    }
    int valueAt(int setting, int time) {
        auto& h = history[setting];
        auto it = upper_bound(h.begin(), h.end(), make_pair(time, INT_MAX));
        int found = it == h.begin() ? -1 : prev(it)->second;
        return found;  // viz: ask
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    SettingsLog log;
    while (q--) {
        char op;
        int setting, time;
        cin >> op >> setting >> time;
        if (op == 'S') {
            int value;
            cin >> value;
            cout << log.change(setting, time, value) << '\n';
        } else {
            cout << log.valueAt(setting, time) << '\n';
        }
    }
    return 0;
}
