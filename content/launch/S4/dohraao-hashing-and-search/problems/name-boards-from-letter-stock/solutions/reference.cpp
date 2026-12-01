#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    cin >> name;
    vector<long long> have(26);   // have[c]: pieces of letter c in the stock
    for (auto &x : have) cin >> x;
    long long w;                  // blank pieces, each can become any letter
    cin >> w;
    long long L = name.size();
    vector<long long> need(26, 0);   // need[c]: letter c on 1 board
    for (char ch : name) need[ch - 'a']++;
    // x boards are possible when the letters they lack, added up, are at most w.
    // Every board uses L pieces, so x is at most (all pieces) / L.
    long long total = w;
    for (long long x : have) total += x;
    long long lo = 0, hi = total / L, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long shortBy = 0;
        for (int c = 0; c < 26; c++)
            if (need[c] * mid > have[c]) shortBy += need[c] * mid - have[c];
        if (shortBy <= w) {
            ans = mid;
            lo = mid + 1;   // viz: fits
        } else {
            hi = mid - 1;   // viz: short
        }
    }
    cout << ans << '\n';
    return 0;
}
