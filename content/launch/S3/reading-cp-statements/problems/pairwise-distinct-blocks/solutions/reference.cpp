#include <bits/stdc++.h>
using namespace std;

// Greedy: keep the block open as long as its codes stay pairwise distinct; cut right
// before the first code that is already in it. When a block closes, clear only the codes
// it used (a[start..i-1]): every code is set and cleared once, O(n) per test.
static bool seen[200001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (auto& x : a) cin >> x;
        vector<int> lengths;
        int start = 0;
        for (int i = 0; i < n; i++) {
            int v = a[i];
            if (seen[v]) {
                for (int j = start; j < i; j++) seen[a[j]] = false;
                lengths.push_back(i - start);                                  // viz: cut
                start = i;
            }
            seen[v] = true;
        }
        for (int j = start; j < n; j++) seen[a[j]] = false;
        lengths.push_back(n - start);
        string line = to_string(lengths.size()) + "\n";
        for (size_t b = 0; b < lengths.size(); b++)
            line += to_string(lengths[b]) + (b + 1 < lengths.size() ? " " : "\n");
        out += line;                                                           // viz: done
    }
    cout << out;
    return 0;
}
