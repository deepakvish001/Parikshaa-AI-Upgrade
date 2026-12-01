#include <bits/stdc++.h>
using namespace std;

// A query must only read the map. dict[w] would insert w with 0 points when it is missing,
// so we use find(), which never changes the map.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, k;
    cin >> n >> q >> k;
    unordered_map<string, int> dict;
    dict.reserve(2 * n);
    for (int i = 0; i < n; i++) {
        string w;
        int s;
        cin >> w >> s;
        dict[w] = s;  // writing is the 1 place where [] is right
    }
    string out;
    for (int j = 0; j < q; j++) {
        string w;
        cin >> w;
        auto it = dict.find(w);
        if (it == dict.end()) {
            out += "unknown\n";                                                // viz: unknown
        } else {
            out += to_string(it->second) + '\n';                               // viz: ask
        }
    }
    vector<pair<int, string>> ranked;
    for (auto& [w, s] : dict) ranked.push_back({-s, w});
    sort(ranked.begin(), ranked.end());                                        // viz: rank
    out += to_string(dict.size());
    for (int i = 0; i < k; i++) out += ' ' + ranked[i].second;
    out += '\n';
    cout << out;
    return 0;
}
