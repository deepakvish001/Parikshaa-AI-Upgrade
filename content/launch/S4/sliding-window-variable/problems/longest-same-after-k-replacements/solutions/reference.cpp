#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    // count[c] = beads of colour c in the window s[left..right].
    // top = the largest count seen in any window so far; it never goes down.
    int count[26] = {0};
    int top = 0, left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        int c = s[right] - 'A';
        count[c]++;
        top = max(top, count[c]);
        // Repaints needed = length - top. Too many: drop the leftmost bead.
        while ((right - left + 1) - top > k) {
            count[s[left] - 'A']--;
            left++;  // viz: shrink
        }
        if (right - left + 1 > best) {
            best = right - left + 1;  // viz: better
        }
    }
    cout << best << "\n";
    return 0;
}
