#include <bits/stdc++.h>
using namespace std;

static int highBit(long long x) { return 63 - __builtin_clzll((unsigned long long)x); }
// a[i], b[i]: the two settings of bell i + 1. Return {count, setting}; {-1, ""} when Meera cannot win.
pair<long long, string> setBells(int n, const vector<long long>& a, const vector<long long>& b) {
    long long basis[61] = {0};
    int owner[61];
    for (int p = 0; p < 61; p++) owner[p] = -1;
    long long need = 0;
    for (long long x : a) need ^= (int)x;
    int rnk = 0;
    for (int i = n - 1; i >= 0; i--) {
        long long x = a[i] ^ b[i];
        while (x) {
            int p = highBit(x);
            if (!basis[p]) {
                basis[p] = x;
                owner[p] = i;
                rnk++;  // viz: insert
                break;
            }
            x ^= basis[p];
        }
    }
    auto reachable = [&](long long x, int start) {
        while (x) {
            int p = highBit(x);
            if (owner[p] < start) return false;
            x ^= basis[p];
        }
        return true;
    };
    if (!reachable(need, 0)) return {-1, ""};
    string letters;
    for (int i = 0; i < n; i++) {
        if (reachable(need, i + 1)) {
            letters += 'A';  // viz: keep
        } else {
            need ^= a[i] ^ b[i];
            letters += 'B';  // viz: swap
        }
    }
    long long ways = 1;
    for (int i = 0; i < n - rnk; i++) ways = ways * 2 % 1000000007;
    return {ways, letters};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    auto answer = setBells(n, a, b);
    if (answer.first < 0) cout << -1 << '\n';
    else cout << answer.first << '\n' << answer.second << '\n';
    return 0;
}
