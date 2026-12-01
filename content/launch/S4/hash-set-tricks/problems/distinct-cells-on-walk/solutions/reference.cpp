#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // |x| and |y| never pass n <= 2 * 10^5. Shift both by OFF so they are 0..400000, then
    // key = (x + OFF) * M + (y + OFF) with M = 400001 is different for different cells.
    // The key reaches about 1.6 * 10^11, so it must be a long long.
    const long long OFF = 200000, M = 400001;
    unordered_set<long long> seen;
    seen.reserve(2 * (n + 1));
    long long x = 0, y = 0;
    seen.insert((x + OFF) * M + (y + OFF));  // the start counts as visited
    int repeats = 0;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c == 'U') y++;
        else if (c == 'D') y--;
        else if (c == 'L') x--;
        else x++;
        long long key = (x + OFF) * M + (y + OFF);
        if (seen.count(key)) {
            repeats++;  // viz: old
        } else {
            seen.insert(key);  // viz: new
        }
    }
    cout << seen.size() << "\n";
    return 0;
}
