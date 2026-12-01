#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    vector<int> a(n);
    bool seen[26] = {false};
    int letters = 0;   // how many different letters the whole string has
    for (int i = 0; i < n; i++) {
        a[i] = s[i] - 'a';
        if (!seen[a[i]]) { seen[a[i]] = true; letters++; }
    }
    int best = 0;
    // Pass t: for each r, the longest window ending at r with at most t different letters.
    // A window with exactly t letters, all t of them at least k times, is a good piece.
    for (int t = 1; t <= letters; t++) {
        int cnt[26] = {0};   // viz: pass
        int uniq = 0;   // letters with count >= 1 in the window
        int good = 0;   // letters with count >= k in the window
        int l = 0;
        for (int r = 0; r < n; r++) {
            int x = a[r];
            cnt[x]++;
            if (cnt[x] == 1) uniq++;
            if (cnt[x] == k) good++;
            while (uniq > t) {   // too many different letters: shrink from the left
                int y = a[l];
                if (cnt[y] == k) good--;
                cnt[y]--;
                if (cnt[y] == 0) uniq--;
                l++;
            }
            if (uniq == t && good == t && r - l + 1 > best) {
                best = r - l + 1;   // viz: record
            }
        }
    }
    cout << best << '\n';
    return 0;
}
