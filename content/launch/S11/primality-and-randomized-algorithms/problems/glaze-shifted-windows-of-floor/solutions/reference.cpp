#include <bits/stdc++.h>
using namespace std;

const int TOP = 1000000;
const long long P1 = 1000000007, P2 = 998244353;

int countShifted(const vector<int>& pattern, const vector<int>& row) {
    int m = pattern.size(), n = row.size();
    if (n < m) return 0;
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    long long b1 = 2 + rng() % (P1 - 3), b2 = 2 + rng() % (P2 - 3);
    vector<long long> one(TOP + 1, 1), two(TOP + 1, 1);
    for (int i = 1; i <= TOP; i++) {
        one[i] = one[i - 1] * b1 % P1;
        two[i] = two[i - 1] * b2 % P2;
    }
    long long want = 0, ha = 0, hb = 0, s = 0, wa = 0, wb = 0;
    for (int c : pattern) {
        want += c;
        ha = (ha + one[c]) % P1;
        hb = (hb + two[c]) % P2;
    }
    for (int i = 0; i < m; i++) {
        s += row[i];
        wa = (wa + one[row[i]]) % P1;
        wb = (wb + two[row[i]]) % P2;
    }
    int total = 0;
    for (int start = 0; start + m <= n; start++) {
        if (start) {
            int in = row[start + m - 1], out = row[start - 1];
            s += in - out;
            wa = (wa + one[in] - one[out] + P1) % P1;
            wb = (wb + two[in] - two[out] + P2) % P2;
        }
        long long diff = s - want;
        long long d = diff / m;
        long long up = d > 0 ? d : 0, down = d < 0 ? -d : 0;
        bool same = diff % m == 0 && wa * one[down] % P1 == ha * one[up] % P1 && wb * two[down] % P2 == hb * two[up] % P2;
        total += same;  // viz: part
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<int> pattern(m), row(n);
    for (int& c : pattern) cin >> c;
    for (int& c : row) cin >> c;
    cout << countShifted(pattern, row) << '\n';
    return 0;
}
