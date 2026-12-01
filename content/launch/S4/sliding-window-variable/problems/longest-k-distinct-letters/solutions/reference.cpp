#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    // count[c] = how many times letter c is in the window s[left..right];
    // distinct = how many letters have count > 0.
    int count[26] = {0};
    int distinct = 0, left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        int c = s[right] - 'a';
        if (count[c] == 0) distinct++;
        count[c]++;
        // Too many different letters: drop letters from the left until at most k remain.
        while (distinct > k) {
            int d = s[left] - 'a';
            count[d]--;
            if (count[d] == 0) distinct--;  // the last copy of that letter left the window
            left++;  // viz: shrink
        }
        if (right - left + 1 > best) {
            best = right - left + 1;  // viz: better
        }
    }
    cout << best << "\n";
    return 0;
}
