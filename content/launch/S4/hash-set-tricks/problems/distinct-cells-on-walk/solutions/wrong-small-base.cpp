#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    unordered_set<long long> seen;
    long long x = 0, y = 0;
    // Mistake: 1000 is not larger than every |y|. With y up to 2 * 10^5, the cells (1, 0) and
    // (0, 1000) both get the key 1000, so they count as 1 cell.
    seen.insert(x * 1000 + y);
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c == 'U') y++;
        else if (c == 'D') y--;
        else if (c == 'L') x--;
        else x++;
        seen.insert(x * 1000 + y);
    }
    cout << seen.size() << "\n";
    return 0;
}
