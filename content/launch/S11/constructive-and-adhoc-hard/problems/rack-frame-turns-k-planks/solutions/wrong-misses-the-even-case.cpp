#include <bits/stdc++.h>
using namespace std;

// s is a string of 0 and 1. Fill places (from 1) with a smallest set of turns, or return false if impossible.
bool frameTurns(const string& s, int k, vector<int>& places) {
    int n = s.size();
    int g = __gcd(n, k), size = n / g;
    vector<int> x(n), ones(g), flip(g);
    for (int r = 0; r < g; r++) {
        int j = r, value = 0;
        for (int step = 0; step < size; step++) {
            x[j] = value;
            j = (j + k) % n;
            value ^= (s[j] - '0') ^ (s[(j + n - 1) % n] - '0');  // viz: walk
        }
        if (value) return false;
    }
    int parity = s[0] - '0';
    for (int u = 0; u < k; u++) parity ^= x[(n - u) % n];
    int odd = (k / g) % 2;
    if (!odd && parity && k < 0) return false;
    for (int i = 0; i < n; i++) ones[i % g] += x[i];
    int chosen = 0, cheapest = 0;
    for (int r = 0; r < g; r++) {
        flip[r] = 2 * ones[r] > size ? 1 : 0;  // viz: pick
        chosen ^= flip[r];
        if (abs(size - 2 * ones[r]) < abs(size - 2 * ones[cheapest])) cheapest = r;
    }
    if (odd && chosen != parity) flip[cheapest] ^= 1;
    for (int i = 0; i < n; i++)
        if (x[i] ^ flip[i % g]) places.push_back(i + 1);
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int cases;
    cin >> cases;
    while (cases--) {
        int n, k;
        string s;
        cin >> n >> k >> s;
        vector<int> places;
        if (!frameTurns(s, k, places)) {
            cout << -1 << '\n';
            continue;
        }
        cout << places.size();
        for (int p : places) cout << ' ' << p;
        cout << '\n';
    }
    return 0;
}
