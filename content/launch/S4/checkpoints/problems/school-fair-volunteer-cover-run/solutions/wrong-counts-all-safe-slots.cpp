#include <bits/stdc++.h>
using namespace std;

struct Team {
    int l, r, v;
};

// Return the longest run of safe slots.
int longestCovered(int n, long long need, const vector<Team>& teams) {
    vector<long long> change(n + 2, 0);
    for (const Team& t : teams) {
        change[t.l] += t.v;
        change[t.r + 1] -= t.v;
    }
    long long now = 0;
    int run = 0, best = 0;
    for (int slot = 1; slot <= n; slot++) {
        now += change[slot];
        run = now >= need ? run + 1 : run;  // viz: slot
        best = std::max(best, run);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long need;
    cin >> n >> q >> need;
    vector<Team> teams(q);
    for (Team& t : teams) cin >> t.l >> t.r >> t.v;
    cout << longestCovered(n, need, teams) << '\n';
    return 0;
}
