#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 5>> col(n);
    for (auto& c : col)
        for (int& x : c) cin >> x;
    while (q--) {
        int i;
        cin >> i;
        for (int& x : col[i - 1]) cin >> x;
        long long answer = LLONG_MAX;
        for (int first = 0; first < 4; first++) {
            long long dp[4];
            for (int a = 0; a < 4; a++) dp[a] = a == first ? 0 : (long long)1e15;
            for (const auto& c : col) {
                long long next[4] = {LLONG_MAX, LLONG_MAX, LLONG_MAX, LLONG_MAX};
                long long ring[4] = {0, c[3], c[4], c[3] + c[4]};
                for (int a = 0; a < 4; a++) {
                    int x = a & 1, y = a >> 1;
                    long long cost = x == 0 ? max(c[0], 0) : max(-c[0], 0);
                    cost += y == 0 ? max(c[1], 0) : max(-c[1], 0);
                    if (x != y) cost += c[2];
                    for (int b = 0; b < 4; b++) next[b] = min(next[b], dp[a] + cost + ring[a ^ b]);
                }
                for (int b = 0; b < 4; b++) dp[b] = next[b];
            }
            answer = min(answer, dp[first]);
        }
        cout << answer << '\n';
    }
}
