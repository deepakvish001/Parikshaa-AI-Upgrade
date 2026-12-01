#include <bits/stdc++.h>
using namespace std;

// A hash map holds the counts; a separate vector keeps the members in the order of
// their first can. Never print by walking the map: std::map is sorted by number,
// and unordered_map has no useful order at all.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        cin >> n;
        unordered_map<int, int> cnt;
        cnt.reserve(2 * n);
        vector<int> order;
        for (int i = 0; i < n; i++) {
            int x;
            cin >> x;
            auto it = cnt.find(x);
            if (it != cnt.end()) {
                it->second++;                                                  // viz: again
            } else {
                cnt[x] = 1;
                order.push_back(x);                                            // viz: new
            }
        }
        out += to_string(order.size()) + "\n";
        for (size_t j = 0; j < order.size(); j++) out += (j ? " " : "") + to_string(order[j]);
        out += "\n";
        for (size_t j = 0; j < order.size(); j++) out += (j ? " " : "") + to_string(cnt[order[j]]);
        out += "\n";                                                           // viz: answer
    }
    cout << out;
    return 0;
}
