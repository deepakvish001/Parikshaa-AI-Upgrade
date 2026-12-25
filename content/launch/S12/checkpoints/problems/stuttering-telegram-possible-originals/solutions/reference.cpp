#include <bits/stdc++.h>
using namespace std;

const long long MOD = 2147483647;
vector<long long> prefix, power;

bool same(int a, int b, int len) {
    long long x = (prefix[a + len] - prefix[a] * power[len] % MOD + MOD) % MOD;
    long long y = (prefix[b + len] - prefix[b] * power[len] % MOD + MOD) % MOD;
    return x == y;
}

// Return the number of different originals that could have become s.
int countOriginals(const string& s) {
    int n = s.size();
    long long base = 1000 + (long long)(chrono::steady_clock::now().time_since_epoch().count() % 1000000);
    prefix.assign(n + 1, 0);
    power.assign(n + 1, 1);
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = (prefix[i] * base + s[i]) % MOD;
        power[i + 1] = power[i] * base % MOD;
    }
    int total = 0;
    for (int len = 1; len <= n / 2; len++) {
        int anchor = 0, last = n - len;
        while (anchor < last) {
            int other = anchor + len;
            if (s[anchor] != s[other]) {  // viz: anchor
                anchor += len;
                continue;
            }
            int limit = last - anchor, right = 1, step = 1;
            while (right + step <= limit && same(anchor + right, other + right, step)) right += step, step *= 2;
            while (step > 1) {
                step /= 2;
                if (right + step <= limit && same(anchor + right, other + right, step)) right += step;
            }
            int reach = min(anchor, len);
            int low = 0;
            step = 1;
            while (low + step <= reach && same(anchor - low - step, other - low - step, step)) low += step, step *= 2;
            while (step > 1) {
                step /= 2;
                if (low + step <= reach && same(anchor - low - step, other - low - step, step)) low += step;
            }
            if (low + right >= len) total++;  // viz: found
            anchor = ((anchor + right) / len + 1) * len;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << countOriginals(s) << '\n';
    return 0;
}
