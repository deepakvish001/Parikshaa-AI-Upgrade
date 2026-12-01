#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: no hash map. Each word's sorted key is compared with the key of every shelf
// opened so far. With 10^5 words that are almost all different, that is about 5 * 10^9 string checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> keys;
    vector<vector<string>> shelves;
    for (int i = 0; i < n; i++) {
        string w;
        cin >> w;
        string key = w;
        sort(key.begin(), key.end());
        size_t s = 0;
        while (s < keys.size() && keys[s] != key) s++;
        if (s == keys.size()) {
            keys.push_back(key);
            shelves.push_back({});
        }
        shelves[s].push_back(w);
    }
    for (auto& g : shelves) sort(g.begin(), g.end());
    sort(shelves.begin(), shelves.end(), [](const vector<string>& a, const vector<string>& b) { return a[0] < b[0]; });
    string out = to_string(shelves.size()) + "\n";
    for (const auto& g : shelves) {
        for (size_t i = 0; i < g.size(); i++) {
            if (i) out += ' ';
            out += g[i];
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
