#include <bits/stdc++.h>
using namespace std;

static int digitSum(long long x) {
    int s = 0;
    for (; x; x /= 10) s += x % 10;
    return s;
}
// Return how many s in 1..n start a book whose digit total is divisible by m.
long long luckyBooks(long long n, int k, int m) {
    vector<int> low(1000), extra(1000);
    int window = 0;
    for (int i = 0; i < k; i++) window += digitSum(i % 1000);
    for (int l = 0; l < 1000; l++) {
        low[l] = window;
        extra[l] = max(0, l + k - 1000);
        window += digitSum((l + k) % 1000) - digitSum(l);
    }
    vector<vector<long long>> f(19, vector<long long>(m, 0));
    f[0][0] = 1;
    for (int len = 0; len < 18; len++)
        for (int d = 0; d < 10; d++)
            for (int r = 0; r < m; r++) f[len + 1][(r + d) % m] += f[len][r];
    long long high = n / 1000, last = n % 1000, total = 0;
    long long p = 1;
    for (int t = 0; p - 1 < high; t++, p *= 10) {
        long long full = high / (10 * p), rem = high % (10 * p);
        vector<long long> base(m, 0), cnt(m, 0);
        string text = to_string(full);
        int prefix = 0;
        for (size_t i = 0; i < text.size(); i++) {
            const vector<long long>& row = f[text.size() - 1 - i];
            for (int v = 0; v < text[i] - '0'; v++)
                for (int r = 0; r < m; r++) base[(r + prefix + v) % m] += row[r];
            prefix += text[i] - '0';
        }
        int own = digitSum(full);
        for (int d = 0; d < 9; d++) {
            int shift = d + 9 * t;
            for (int r = 0; r < m; r++) cnt[(r + shift) % m] += base[r];
            if (d * p + p - 1 < rem) cnt[(own + shift) % m] += 1;  // viz: group
        }
        int step = 1 - 9 * t;
        vector<int> hist(m, 0);
        for (int l = 0; l < 1000; l++) hist[((low[l] + extra[l] * step) % m + m) % m]++;
        for (int r = 0; r < m; r++) total += cnt[r] * hist[(m - (long long)k * r % m) % m];
    }
    int now = digitSum(high), after = digitSum(high + 1);
    for (int l = 0; l <= last; l++)
        if (((k * now + low[l] + extra[l] * (after - now)) % m + m) % m == 0) total++;
    if (low[0] % m == 0) total--;
    return total;
}

int main() {
    long long n;
    int k, m;
    cin >> n >> k >> m;
    cout << luckyBooks(n, k, m) << '\n';
    return 0;
}
