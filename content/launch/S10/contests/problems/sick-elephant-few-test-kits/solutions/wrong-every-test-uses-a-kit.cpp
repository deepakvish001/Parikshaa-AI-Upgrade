#include <bits/stdc++.h>
using namespace std;

// trays holds bit masks of elephants. Return the fewest tests in the worst case, or -1.
int fewestTests(int n, const vector<int>& trays, int kits) {
    const int NEVER = 99;
    int full = (1 << n) - 1;
    vector<int> prev(full + 1, 0), cur(full + 1, 0);
    for (int s = 1; s <= full; s++)
        if (s & (s - 1)) prev[s] = NEVER;
    for (int k = 0; k < kits; k++) {
        for (int s = 1; s <= full; s++) {
            if (!(s & (s - 1))) continue;
            int best = NEVER;
            for (int t : trays) {
                int a = s & t;
                if (a && a != s) best = min(best, 1 + max(prev[a], prev[s ^ a]));
            }
            cur[s] = best;  // viz: group
        }
        prev = cur;
    }
    return prev[full] >= NEVER ? -1 : prev[full];
}

int main() {
    int n, m, kits;
    cin >> n >> m >> kits;
    vector<int> trays(m, 0);
    for (int& t : trays) {
        string row;
        cin >> row;
        for (int i = 0; i < n; i++)
            if (row[i] == '1') t |= 1 << i;
    }
    cout << fewestTests(n, trays, kits) << '\n';
    return 0;
}
