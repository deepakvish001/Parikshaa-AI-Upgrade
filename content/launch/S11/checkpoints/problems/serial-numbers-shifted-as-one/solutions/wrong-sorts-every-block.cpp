#include <bits/stdc++.h>
using namespace std;

// p is the roster, t the log. Return {count, smallest start, counted from 1}.
pair<int, int> hiddenRoster(int m, int n, const vector<int>& p, const vector<int>& t) {
    const long long mod = 2147483647;
    mt19937 random(chrono::steady_clock::now().time_since_epoch().count());
    vector<vector<int>> power(2, vector<int>(1000001, 1));
    for (auto& row : power) {
        long long z = 2 + random() % (mod - 3);
        for (int i = 1; i <= 1000000; i++) row[i] = (long long)row[i - 1] * z % mod;
    }
    long long want[2] = {0, 0}, have[2] = {0, 0}, target = 0, sum = 0;
    for (int v : p) {
        target += v;
        for (int k = 0; k < 2; k++) want[k] = (want[k] + power[k][v]) % mod;
    }
    int total = 0, first = 0;
    for (int i = 0; i < n; i++) {
        sum += t[i];
        for (int k = 0; k < 2; k++) have[k] = (have[k] + power[k][t[i]]) % mod;
        if (i >= m) {
            sum -= t[i - m];
            for (int k = 0; k < 2; k++) have[k] = (have[k] - power[k][t[i - m]] + mod) % mod;
        }
        if (i >= m - 1) {
            vector<int> block(t.begin() + i - m + 1, t.begin() + i + 1), roster = p;
            sort(block.begin(), block.end());
            sort(roster.begin(), roster.end());
            bool same = true;
            int gap = block[0] - roster[0];
            for (int j = 0; j < m; j++) same = same && block[j] - roster[j] == gap;
            if (same) {
                total++;
                if (first == 0) first = i - m + 2;
            }
        }
        if (i < 0) {
            long long d = (sum - target) / m;
            bool ok = true;  // viz: same
            for (int k = 0; k < 2; k++) {
                if (d >= 0) ok = ok && have[k] == want[k] * power[k][d] % mod;
                else ok = ok && have[k] * power[k][-d] % mod == want[k];
            }
            if (ok) {
                total++;
                if (first == 0) first = i - m + 2;
            }
        }
    }
    return {total, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<int> p(m), t(n);
    for (int& v : p) cin >> v;
    for (int& v : t) cin >> v;
    auto [total, first] = hiddenRoster(m, n, p, t);
    cout << total << ' ' << first << '\n';
    return 0;
}
