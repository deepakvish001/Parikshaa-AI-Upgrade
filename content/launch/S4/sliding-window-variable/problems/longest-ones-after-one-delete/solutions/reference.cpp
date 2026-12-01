#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // The window s[left..right] holds at most 1 missed day ('0').
    // Striking out 1 day of the window leaves right - left practice days in a row.
    int best = 0, zeros = 0, left = 0;
    for (int right = 0; right < n; right++) {
        if (s[right] == '0') zeros++;
        while (zeros > 1) {
            if (s[left] == '0') {
                zeros--;   // viz: drop
            }
            left++;
        }
        best = max(best, right - left);   // viz: grow
    }
    cout << best << '\n';
    return 0;
}
