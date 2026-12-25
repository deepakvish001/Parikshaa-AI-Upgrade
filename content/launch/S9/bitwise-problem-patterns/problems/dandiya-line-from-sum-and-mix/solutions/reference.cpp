#include <bits/stdc++.h>
using namespace std;

// s[i] and x[i] are the sum and XOR of badges i and i+1 (0-indexed). Return the count.
long long countLines(int n, const vector<int>& s, const vector<int>& x) {
    const int mask = (1 << 30) - 1;
    int prefix = 0, fixedBits = 0, value = 0;
    for (int i = 0; i + 1 < n; i++) {
        if (s[i] < x[i] || (s[i] - x[i]) % 2 != 0) return 0;
        int both = (s[i] - x[i]) / 2;
        if (both & x[i]) return 0;
        int known = mask & ~x[i];
        int want = (both ^ prefix) & known;
        if ((want ^ value) & fixedBits & known) return 0;
        fixedBits |= known;
        value |= want;  // viz: note
        prefix ^= x[i];
    }
    return 1LL << (30 - __builtin_popcount(fixedBits));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n - 1), x(n - 1);
    for (int& v : s) cin >> v;
    for (int& v : x) cin >> v;
    cout << countLines(n, s, x) << '\n';
    return 0;
}
