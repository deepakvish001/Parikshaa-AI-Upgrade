#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (b = (b % MOD + MOD) % MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// weights[i] = {p, q, u, v} of cup i, for i = 1..n-1. Return the expected time modulo MOD.
long long expectedSeconds(int n, int s, const vector<array<int, 4>>& weights) {
    // time(i) = a x + b y + c z + e, with x, y, z the times of the cups 1, 2 and n-1
    long long inverse[101] = {0};
    for (int w = 1; w <= 100; w++) inverse[w] = power(w, MOD - 2);
    vector<array<long long, 4>> form(n + 3);  // form[i + 1] belongs to cup i
    form[0] = {0, 0, 1, 0};
    form[1] = {0, 0, 0, 0};
    form[2] = {1, 0, 0, 0};
    form[3] = {0, 1, 0, 0};
    for (int i = 1; i < n; i++) {
        auto [p, q, u, v] = weights[i];
        long long total = p + q + u + v;
        for (int j = 0; j < 4; j++) {
            long long sum = total * form[i + 1][j] - p * form[i - 1][j] - q * form[i][j] - u * form[i + 2][j];
            if (j == 3) sum -= total;
            sum %= MOD;
            if (sum < 0) sum += MOD;
            form[i + 3][j] = sum * inverse[v] % MOD;  // viz: cup
        }
    }
    // cup n-1 is z, cup n is cup 0, cup n+1 is cup 1
    array<long long, 4> rows[3] = {form[n], form[n + 1], form[n + 2]};
    rows[0][2] = (rows[0][2] + MOD - 1) % MOD;
    rows[2][0] = (rows[2][0] + MOD - 1) % MOD;
    for (int col = 0; col < 3; col++) {
        int at = col;
        while (at < 2 && rows[at][col] == 0) at++;
        swap(rows[at], rows[col]);
        long long w = power(rows[col][col], MOD - 2);
        for (auto& a : rows[col]) a = a * w % MOD;
        for (int r = 0; r < 3; r++) {
            if (r == col) continue;
            long long f = MOD - rows[r][col];
            for (int j = 0; j < 4; j++) rows[r][j] = (rows[r][j] + f * rows[col][j]) % MOD;
        }
    }
    long long answer = form[s + 1][3];
    for (int j = 0; j < 3; j++) answer = (answer + form[s + 1][j] * (MOD - rows[j][3])) % MOD;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    cin >> n >> s;
    vector<array<int, 4>> weights(n);
    for (int i = 1; i < n; i++) for (int& w : weights[i]) cin >> w;
    cout << expectedSeconds(n, s, weights) << '\n';
    return 0;
}
