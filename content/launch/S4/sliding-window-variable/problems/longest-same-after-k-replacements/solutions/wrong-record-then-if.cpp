#include <bits/stdc++.h>
using namespace std;

// Mistake: records the window length first and only then checks it, with a single "if". The
// length of a window that needs k + 1 repaints is already counted before the bead is dropped,
// so the answer can be 1 too big.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    int cnt[26] = {0};
    int top = 0, left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        int c = s[right] - 'A';
        cnt[c]++;
        top = max(top, cnt[c]);
        best = max(best, right - left + 1);
        if ((right - left + 1) - top > k) {
            cnt[s[left] - 'A']--;
            left++;
        }
    }
    cout << best << "\n";
    return 0;
}
