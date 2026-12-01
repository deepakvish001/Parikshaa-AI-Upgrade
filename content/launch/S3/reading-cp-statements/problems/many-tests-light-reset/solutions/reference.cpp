#include <bits/stdc++.h>
using namespace std;

// 1 count table for the whole input. After each bus, only the cells of that
// bus's stop codes go back to 0: the total work is the sum of n, not t * 10^6.
static int cnt[1000001];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    vector<int> vals;
    while (t--) {
        int n;
        cin >> n;
        vals.resize(n);
        int best_v = 0, best_c = 0;
        for (int i = 0; i < n; i++) {
            cin >> vals[i];
            int x = vals[i];
            cnt[x]++;
            int c = cnt[x];                                                    // viz: count
            if (c > best_c || (c == best_c && x < best_v)) {
                best_v = x;
                best_c = c;
            }
        }
        out += to_string(best_v) + " " + to_string(best_c) + "\n";             // viz: answer
        for (int x : vals) {
            cnt[x] = 0;                                                        // viz: reset
        }
    }
    cout << out;
    return 0;
}
