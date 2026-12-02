#include <bits/stdc++.h>
using namespace std;

// Turns a code into 1 number in base 37 (symbols 0..35, and 36 for a hidden place).
// 37^10 is about 4.8 * 10^15, so it fits in a long long.
static int sym(char ch) { return ch >= 'A' ? ch - 'A' : 26 + (ch - '0'); }

// Pairs of equal values in a sorted list: a run of g equal values gives g * (g - 1) / 2.
static long long equalPairs(vector<long long>& v) {
    sort(v.begin(), v.end());
    long long res = 0;
    size_t i = 0;
    while (i < v.size()) {
        size_t j = i;
        while (j < v.size() && v[j] == v[i]) j++;
        long long g = (long long)(j - i);
        res += g * (g - 1) / 2;
        i = j;
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<string> codes(n);
    for (auto& c : codes) cin >> c;
    // 2 codes differ in exactly 1 place p exactly when they match after place p is hidden and
    // they are not equal. Equal codes match with any place hidden, so they are counted L times.
    long long total = 0;
    vector<long long> keys(n);
    for (int p = 0; p < L; p++) {
        for (int i = 0; i < n; i++) {
            long long k = 0;
            for (int q = 0; q < L; q++) k = k * 37 + (q == p ? 36 : sym(codes[i][q]));
            keys[i] = k;
        }
        long long pairs_here = equalPairs(keys);
        total += pairs_here;  // viz: hide
    }
    for (int i = 0; i < n; i++) {
        long long k = 0;
        for (int q = 0; q < L; q++) k = k * 37 + sym(codes[i][q]);
        keys[i] = k;
    }
    long long eqpairs = equalPairs(keys);
    long long ans = total - (long long)L * eqpairs;  // viz: dups
    cout << ans << "\n";  // viz: answer
    return 0;
}
