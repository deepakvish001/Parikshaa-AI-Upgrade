#include <bits/stdc++.h>
using namespace std;

// Mistake: each shelf is a set<string>, so a word written on 2 cards is kept only once.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    map<string, set<string>> shelves;
    for (int i = 0; i < n; i++) {
        string w;
        cin >> w;
        string key = w;
        sort(key.begin(), key.end());
        shelves[key].insert(w);
    }
    vector<vector<string>> groups;
    for (auto& kv : shelves) groups.push_back(vector<string>(kv.second.begin(), kv.second.end()));
    sort(groups.begin(), groups.end(), [](const vector<string>& a, const vector<string>& b) { return a[0] < b[0]; });
    string out = to_string(groups.size()) + "\n";
    for (const auto& g : groups) {
        for (size_t i = 0; i < g.size(); i++) {
            if (i) out += ' ';
            out += g[i];
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
