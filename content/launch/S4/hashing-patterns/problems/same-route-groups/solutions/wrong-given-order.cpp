#include <bits/stdc++.h>
using namespace std;

// Bug: drops the repeats but keeps the stops in the order they were written, so "4 2 7" and
// "7 4 2" get different keys although they are the same set of stops.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<string, int> groups;
    int best = 0;
    for (int t = 0; t < n; t++) {
        int k;
        cin >> k;
        unordered_set<int> seen;
        string key;
        for (int i = 0; i < k; i++) {
            int s;
            cin >> s;
            if (seen.insert(s).second) {
                key += to_string(s);
                key += ' ';
            }
        }
        best = max(best, ++groups[key]);
    }
    cout << groups.size() << ' ' << best << '\n';
    return 0;
}
