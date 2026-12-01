#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    const long long OFF = 200000, M = 400001;
    unordered_set<long long> seen;
    long long x = 0, y = 0;
    // Mistake: the start (0, 0) is never put in the set, so a return to the start is not noticed.
    int ans = -1;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c == 'U') y++;
        else if (c == 'D') y--;
        else if (c == 'L') x--;
        else x++;
        long long key = (x + OFF) * M + (y + OFF);
        if (seen.count(key)) {
            ans = i + 1;
            break;
        }
        seen.insert(key);
    }
    cout << ans << "\n";
    return 0;
}
