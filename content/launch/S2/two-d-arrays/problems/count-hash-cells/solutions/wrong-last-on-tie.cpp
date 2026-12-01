#include <bits/stdc++.h>
using namespace std;

int countHash(const vector<string>& g) {
    int total = 0;
    for (size_t r = 0; r < g.size(); r++)
        for (size_t c = 0; c < g[r].size(); c++)
            if (g[r][c] == '#') total++;
    return total;
}

// Wrong: uses >= instead of >, so a later row with the same count replaces the earlier one.
// On a tie it returns the last such row, not the first.
int bestRow(const vector<string>& g) {
    int best = 0;
    int bestCount = -1;
    for (int r = 0; r < (int)g.size(); r++) {
        int cnt = 0;
        for (size_t c = 0; c < g[r].size(); c++)
            if (g[r][c] == '#') cnt++;
        if (cnt >= bestCount) {
            bestCount = cnt;
            best = r;
        }
    }
    return best + 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> g(n);
    for (int r = 0; r < n; r++) cin >> g[r];
    cout << countHash(g) << ' ' << bestRow(g) << '\n';
    return 0;
}
