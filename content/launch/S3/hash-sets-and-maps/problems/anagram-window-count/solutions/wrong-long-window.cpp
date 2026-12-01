#include <bits/stdc++.h>
using namespace std;

// Bug: drops the left letter only when r > m instead of r >= m. The window then holds m + 1
// letters from the second window on, and only the very first window can ever match.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, p;
    cin >> s >> p;
    int n = (int)s.size(), m = (int)p.size();
    array<int, 26> need{}, have{};
    for (char ch : p) need[ch - 'a']++;
    long long count = 0;
    int first = -1;
    for (int r = 0; r < n; r++) {
        have[s[r] - 'a']++;
        if (r > m) have[s[r - m] - 'a']--;
        if (r >= m - 1 && have == need) {
            count++;
            if (first == -1) first = r - m + 2;
        }
    }
    printf("%lld %d\n", count, first);
    return 0;
}
