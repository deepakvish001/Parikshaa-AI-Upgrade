#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long root(long long x) {
    long long r = (long long)sqrt((double)x);
    while (r * r > x) r--;
    while ((r + 1) * (r + 1) <= x) r++;
    return r;
}

// Return the number of possible logs for a crystal of n grams, modulo MOD.
long long countLogs(long long n) {
    int top = (int)root(n);
    vector<int> mu(top + 1, 1);
    vector<char> composite(top + 1, 0);
    for (int p = 2; p <= top; p++) {
        if (composite[p]) continue;
        for (int j = p; j <= top; j += p) {
            composite[j] = 1;
            mu[j] = -mu[j];
        }
        for (long long j = (long long)p * p; j <= top; j += (long long)p * p) mu[j] = 0;
    }
    int size = (int)min(n, (long long)pow((double)n, 0.62) + 1);
    vector<int> isFree(size + 1, 1);
    isFree[0] = 0;
    for (long long d = 2; d * d <= size && d <= 3; d++) {
        for (long long j = d * d; j <= size; j += d * d) isFree[j] = 0;
    }
    vector<int> settings;
    for (int i = 2; i <= size; i++) {
        if (isFree[i]) settings.push_back(i);
    }
    vector<long long> exact(size + 1, 0), logs(size + 1, 0), clean(size + 1, 0);
    exact[1] = 1;
    for (int v = 1; v <= size / 2; v++) {
        exact[v] %= MOD;
        for (int i : settings) {
            if (i > size / v) break;
            exact[v * i] += exact[v];  // viz: grow
        }
    }
    for (int v = 1; v <= size; v++) {
        exact[v] %= MOD;
        logs[v] = (logs[v - 1] + exact[v]) % MOD;
        clean[v] = clean[v - 1] + isFree[v];
    }
    int far = (int)(n / size);
    vector<long long> bigClean(far + 1, 0), bigLogs(far + 1, 0);
    for (int j = 1; j <= far; j++) {
        long long x = n / j;
        for (long long d = 1; d * d <= x && d <= 6; d++) if (d < 4 || d == 6) bigClean[j] += mu[d] * (x / (d * d));
    }
    for (int j = far; j >= 1; j--) {
        long long x = n / j, s = root(x);
        long long found = 1 + MOD - logs[s] * clean[s] % MOD;
        for (long long i : settings) {
            if (i > s) break;
            found += j * i <= far ? bigLogs[j * i] : logs[x / i];
        }
        for (long long v = 1; v <= s; v++) {
            long long upto = j * v <= far ? bigClean[j * v] : clean[x / v];
            found += exact[v] * upto % MOD;  // viz: join
        }
        bigLogs[j] = found % MOD;
    }
    return bigLogs[1];
}

int main() {
    long long n;
    cin >> n;
    cout << countLogs(n) << '\n';
    return 0;
}
