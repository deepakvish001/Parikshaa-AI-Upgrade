#include <bits/stdc++.h>
using namespace std;

// Bug: converts to paise through a double: (long long)(stod(s) * 100). 0.29 * 100 is
// 28.999999999999996, and the cast cuts it to 28 paise. Some prices come out 1 paisa low.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int LIM = 1000000;
    int n;
    string s;
    cin >> n >> s;
    long long target = (long long)(stod(s) * 100);
    vector<int> cnt(LIM, 0);
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        cin >> s;
        long long x = (long long)(stod(s) * 100);
        long long need = target - x;
        if (need > 0 && need < LIM) ans += cnt[need];
        cnt[x]++;
    }
    cout << ans << '\n';
    return 0;
}
