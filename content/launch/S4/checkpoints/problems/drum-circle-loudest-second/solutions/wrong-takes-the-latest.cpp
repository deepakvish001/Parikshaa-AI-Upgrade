#include <bits/stdc++.h>
using namespace std;

pair<int, int> loudestSecond(int n, int T, const vector<int>& p) {
    vector<int> have(T + 1, 0), loud(T + 1, 0);
    for (int q : p)
        if (q <= T) have[q]++;
    for (int q = 1; q <= T; q++) {
        if (have[q] == 0) continue;
        for (int s = q; s <= T; s += q) {
            loud[s] += have[q];  // viz: beat
        }
    }
    int best = 1;
    for (int s = 2; s <= T; s++)
        if (loud[s] >= loud[best]) best = s;
    return {best, loud[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    auto [second, loud] = loudestSecond(n, T, p);
    cout << second << ' ' << loud << '\n';
    return 0;
}
