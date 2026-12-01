#include <bits/stdc++.h>
using namespace std;

// Bug: right answers, but every new block clears the whole seen-array (200001 ints) with
// memset. When every code is the same there are n blocks, so n = 2 * 10^5 means
// 2 * 10^5 clears of 800 KB each: about 1.6 * 10^11 bytes written.
static int seen[200001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (auto& x : a) cin >> x;
        memset(seen, 0, sizeof seen);
        vector<int> lengths;
        int start = 0;
        for (int i = 0; i < n; i++) {
            if (seen[a[i]]) {
                memset(seen, 0, sizeof seen);
                lengths.push_back(i - start);
                start = i;
            }
            seen[a[i]] = 1;
        }
        lengths.push_back(n - start);
        out += to_string(lengths.size()) + "\n";
        for (size_t b = 0; b < lengths.size(); b++)
            out += to_string(lengths[b]) + (b + 1 < lengths.size() ? " " : "\n");
    }
    cout << out;
    return 0;
}
