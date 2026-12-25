#include <bits/stdc++.h>
using namespace std;

// Return the number of timetables modulo 998244353.
int countTimetables(int n, int m, const vector<int>& need, const vector<int>& size) {
    const long long MOD = 998244353;
    long long choose[31][31] = {};
    for (int a = 0; a <= 30; a++) {
        choose[a][0] = 1;
        for (int b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
    }
    int start[4] = {}, left = 0, total = 0;
    for (int v : need) start[v]++, left += v;
    for (int d : size) total += d;
    if (left != total) return 0;
    static long long cur[31][31][4][4], nxt[31][31][4][4];  // [c2][c3][p][q]; c1 follows from what is left
    memset(cur, 0, sizeof cur);
    cur[start[2]][start[3]][0][0] = 1;
    for (int d : size) {
        memset(nxt, 0, sizeof nxt);
        for (int c2 = 0; c2 <= n; c2++)
            for (int c3 = 0; c2 + c3 <= n; c3++)
                for (int p = 0; p <= 3; p++)
                    for (int q = 0; q <= 3; q++) {
                        long long value = cur[c2][c3][p][q];
                        if (!value) continue;
                        int c1 = left - 2 * c2 - 3 * c3;
                        for (int a3 = 0; a3 <= min(d, c3); a3++)
                            for (int a2 = 0; a2 <= min(d - a3, c2 - q); a2++) {
                                int a1 = d - a3 - a2;
                                if (a1 > c1 - p) continue;
                                long long pick = choose[c3][a3] * choose[c2 - q][a2] % MOD * choose[c1 - p][a1] % MOD;
                                long long& to = nxt[c2 - a2 + a3][c3 - a3][a2][a3];
                                to = (to + value * pick) % MOD;  // viz: take
                            }
                    }
        memcpy(cur, nxt, sizeof cur);
        left -= d;
    }
    return cur[0][0][0][0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> need(n), size(m);
    for (int& v : need) cin >> v;
    for (int& v : size) cin >> v;
    cout << countTimetables(n, m, need, size) << '\n';
    return 0;
}
