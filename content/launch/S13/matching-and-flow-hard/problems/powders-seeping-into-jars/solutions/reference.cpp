#include <bits/stdc++.h>
using namespace std;

// Jar i holds a[i] grams and has width t[i]; powder j has b[j] grams and fineness s[j].
long long leastMinutes(const vector<long long>& a, const vector<long long>& t,
                       const vector<long long>& b, const vector<long long>& s) {
    int n = a.size(), m = b.size();
    long long spare = accumulate(a.begin(), a.end(), 0LL) - accumulate(b.begin(), b.end(), 0LL);
    if (spare < 0) return -1;
    vector<int> jars(n), order(m);
    iota(jars.begin(), jars.end(), 0);
    iota(order.begin(), order.end(), 0);
    sort(jars.begin(), jars.end(), [&](int x, int y) { return a[x] * t[y] > a[y] * t[x]; });
    sort(order.begin(), order.end(), [&](int x, int y) { return b[x] * s[y] < b[y] * s[x]; });
    long long k = 1, held = 0, width = 0, done = 0;
    long long fine = accumulate(s.begin(), s.end(), 0LL);
    int j = 0;
    for (int i : jars) {
        held += a[i];
        width += t[i];  // viz: jar
        long long need = held - spare;
        if (need <= 0) continue;
        while ((need - done) * s[order[j]] > fine * b[order[j]]) {
            done += b[order[j]];
            fine -= s[order[j]];
            j++;
        }
        long long part = fine * width;
        k = max(k, (need - done + part - 1) / part);
    }
    return k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), t(n), b(m), s(m);
    for (int i = 0; i < n; i++) cin >> a[i] >> t[i];
    for (int j = 0; j < m; j++) cin >> b[j] >> s[j];
    cout << leastMinutes(a, t, b, s) << '\n';
    return 0;
}
