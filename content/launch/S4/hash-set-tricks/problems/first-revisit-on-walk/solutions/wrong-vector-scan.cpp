#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // Mistake: a vector instead of a set. Each step scans every earlier tile, so a walk with no
    // revisit costs about n * n / 2 = 2 * 10^10 comparisons.
    vector<pair<int, int>> seen;
    seen.push_back({0, 0});
    int x = 0, y = 0, ans = -1;
    for (int i = 0; i < n && ans == -1; i++) {
        char c = s[i];
        if (c == 'U') y++;
        else if (c == 'D') y--;
        else if (c == 'L') x--;
        else x++;
        for (auto &p : seen)
            if (p.first == x && p.second == y) { ans = i + 1; break; }
        seen.push_back({x, y});
    }
    cout << ans << "\n";
    return 0;
}
