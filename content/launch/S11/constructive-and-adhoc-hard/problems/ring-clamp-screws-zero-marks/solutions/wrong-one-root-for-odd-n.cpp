#include <bits/stdc++.h>
using namespace std;

// Return the n counts of turns (pair i = screws i and i+1), fewest in total, or an empty vector if impossible.
vector<long long> screwTurns(int n, long long m, const vector<long long>& a) {
    vector<long long> c(n);
    c[0] = (m - a[0]) % m;
    for (int i = 1; i < n; i++) {
        c[i] = ((-a[i] - c[i - 1]) % m + m) % m;  // viz: chain
    }
    auto value = [&](int i, long long t) { return ((i % 2 == 0 ? c[i] - t : c[i] + t) % m + m) % m; };
    long long t = 0;
    if (n % 2 == 0) {
        if (c[n - 1] != 0) return {};
        vector<long long> up, down;
        for (int i = 0; i < n; i += 2) up.push_back(c[i]);
        for (int i = 1; i < n; i += 2)
            if (c[i]) down.push_back(m - c[i]);
        sort(up.begin(), up.end());
        sort(down.begin(), down.end());
        int best = 0, p = 0;
        for (int j = 0; j < (int)down.size(); j++) {
            while (p < (int)up.size() && up[p] < down[j]) p++;
            if (p - j - 1 < best) {  // viz: try
                best = p - j - 1;
                t = down[j];
            }
        }
    } else {
        long long bestSum = -1;
        for (long long v : {c[n - 1], (m % 2 ? c[n - 1] + m : c[n - 1])}) {
            if (v % 2) continue;
            long long sum = 0;
            for (int i = 0; i < n; i++) sum += value(i, v / 2);
            if (bestSum < 0 || sum < bestSum) {
                bestSum = sum;
                t = v / 2;
            }
        }
        if (bestSum < 0) return {};
    }
    vector<long long> x(n);
    for (int i = 0; i < n; i++) x[i] = value(i, t);
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int cases;
    cin >> cases;
    while (cases--) {
        int n;
        long long m;
        cin >> n >> m;
        vector<long long> a(n);
        for (auto& v : a) cin >> v;
        vector<long long> x = screwTurns(n, m, a);
        if (x.empty()) {
            cout << -1 << '\n';
            continue;
        }
        for (int i = 0; i < n; i++) cout << (i ? " " : "") << x[i];
        cout << '\n';
    }
    return 0;
}
