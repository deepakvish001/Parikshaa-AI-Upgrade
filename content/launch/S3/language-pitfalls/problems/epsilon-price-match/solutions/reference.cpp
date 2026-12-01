#include <bits/stdc++.h>
using namespace std;

// Prices become whole paise straight from the text, so every sum is exact. No double anywhere.
// A price is at most 999999 paise, so a plain array counts the earlier items of each price.
static long long paise(const string& s) {
    long long whole = 0, frac = 0;
    size_t i = 0;
    while (i < s.size() && s[i] != '.') whole = whole * 10 + (s[i++] - '0');
    if (i < s.size()) {
        i++;  // skip '.'
        int digits = 0;
        while (i < s.size()) frac = frac * 10 + (s[i++] - '0'), digits++;
        if (digits == 1) frac *= 10;  // "149.5" means 50 paise, not 5
    }
    return whole * 100 + frac;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int LIM = 1000000;
    int n;
    string s;
    cin >> n >> s;
    long long target = paise(s);
    vector<int> cnt(LIM, 0);
    long long ans = 0;  // up to n * (n - 1) / 2 = 4999950000: past int
    for (int i = 0; i < n; i++) {
        cin >> s;
        long long x = paise(s);                                                // viz: read
        long long need = target - x;
        long long found = (need > 0 && need < LIM) ? cnt[need] : 0;
        ans += found;                                                          // viz: look
        cnt[x]++;
    }
    cout << ans << '\n';
    return 0;
}
