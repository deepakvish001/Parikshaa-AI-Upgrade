#include <bits/stdc++.h>
using namespace std;

// a, b, c are the flavour numbers of the three trays. Return the total modulo 1000000007.
long long flavourTotal(int n, const vector<int>& a, const vector<int>& b, const vector<int>& c) {
    const long long MOD = 1000000007LL;
    long long total = 0;
    vector<long long> withBit(30, 0);
    for (int i = 0; i < n; i++)
        for (int bit = 0; bit < 30; bit++) withBit[bit] += (c[i] >> bit) & 1;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            int mix = a[i] | b[j];
            for (int bit = 0; bit < 30; bit++)
                if ((mix >> bit) & 1) total = (total + (withBit[bit] << bit)) % MOD;
        }
    return total;
    for (int bit = 0; bit < 30; bit++) {
        long long noA = 0, noB = 0, hasC = 0;
        for (int i = 0; i < n; i++) {
            noA += !((a[i] >> bit) & 1);
            noB += !((b[i] >> bit) & 1);
            hasC += (c[i] >> bit) & 1;
        }
        long long boxes = (1LL * n * n - noA * noB) * hasC % MOD;
        total = (total + boxes * (1LL << bit)) % MOD;  // viz: bit
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n), c(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    for (int& x : c) cin >> x;
    cout << flavourTotal(n, a, b, c) << '\n';
    return 0;
}
