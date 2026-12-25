#include <bits/stdc++.h>
using namespace std;

// a, b, h are indexed from 1, junctions from 0. Return the value of every junction mod 998244353.
vector<long long> rideMinutes(int n, const vector<int>& junctions, const vector<int>& a, const vector<int>& b,
                              const vector<int>& h) {
    const long long M = 998244353;
    auto power = [&](long long base, long long e) {
        long long result = 1;
        while (e) {
            if (e & 1) result = result * base % M;
            base = base * base % M;
            e >>= 1;
        }
        return result;
    };
    long long inverse = power(100, M - 2);
    int k = junctions.size();
    vector<int> number(n + 1, -1);
    for (int m = 0; m < k; m++) number[junctions[m]] = m;
    vector<long long> after(k + 1, 0), here(k + 1, 0);
    after[0] = 1;
    vector<vector<long long>> table;
    int i = junctions[0];
    for (int step = 0; step < n; step++) {
        i = i > 1 ? i - 1 : n;
        long long go = a[i] * inverse % M;
        for (int c = 0; c <= k; c++) here[c] = after[c] * go % M;  // viz: step
        here[h[i] - 1] = (here[h[i] - 1] + b[i] * inverse) % M;
        here[k] = (here[k] + 1) % M;
        int m = number[i];
        if (m < 0) {
            after = here;
        } else {
            vector<long long> row(k + 1);
            for (int c = 0; c < k; c++) row[c] = (M - here[c]) % M;
            row[k] = here[k];
            row[m] = (row[m] + 1) % M;
            table.push_back(row);
            after.assign(k + 1, 0);
            after[m] = 1;
        }
    }
    for (int c = 0; c < k; c++) {
        int p = c;
        while (table[p][c] == 0) p++;
        swap(table[c], table[p]);
        long long scale = power(table[c][c], M - 2);
        for (auto& v : table[c]) v = v * scale % M;
        for (int r = 0; r < k; r++) {
            long long f = table[r][c];
            if (r == c || f == 0) continue;
            for (int x = 0; x <= k; x++) table[r][x] = (table[r][x] - f * table[c][x] % M + M) % M;
        }
    }
    vector<long long> answer(k);
    for (int c = 0; c < k; c++) answer[c] = table[c][k];
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> junctions(k), a(n + 1), b(n + 1), h(n + 1);
    for (auto& s : junctions) cin >> s;
    for (int i = 1; i <= n; i++) cin >> a[i] >> b[i] >> h[i];
    for (long long v : rideMinutes(n, junctions, a, b, h)) cout << v << ' ';
    cout << '\n';
    return 0;
}
