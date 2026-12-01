#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // Shift x and y by OFF so they are never negative; M = 400001 is larger than any shifted y,
    // so key = (x + OFF) * M + (y + OFF) is different for different tiles. It needs 64 bits.
    const long long OFF = 200000, M = 400001;
    unordered_set<long long> seen;
    seen.reserve(2 * (n + 1));
    long long x = 0, y = 0;
    seen.insert((x + OFF) * M + (y + OFF));  // the start is a tile the robot has already stood on
    int ans = -1;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c == 'U') y++;
        else if (c == 'D') y--;
        else if (c == 'L') x--;
        else x++;
        long long key = (x + OFF) * M + (y + OFF);
        // Check first, then add: the new tile must not find itself.
        if (seen.count(key)) {
            ans = i + 1;  // viz: found
            break;
        }
        seen.insert(key);  // viz: new
    }
    cout << ans << "\n";
    return 0;
}
