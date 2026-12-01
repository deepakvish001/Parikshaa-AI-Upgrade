#include <bits/stdc++.h>
using namespace std;

long long gcdOf(long long a, long long b) {
    while (b) { long long r = a % b; a = b; b = r; }
    return a;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, x, y;
        cin >> n >> x >> y;
        // 2 even tokens share the factor 2, so every even token needs an odd partner. The friends'
        // team must be 1 odd + 1 even, or the evens left over outnumber the odds. And gcd(x, y) = 1.
        if (gcdOf(x, y) != 1 || (x + y) % 2 == 0) {
            out += "-1\n";  // viz: impossible
            continue;
        }
        int a = min(x, y), b = max(x, y);
        vector<char> used(2 * n + 2, 0);
        used[x] = used[y] = 1;
        out += to_string(x) + " " + to_string(y) + "\n";
        if (a % 2 == 0) {
            // The free blocks 1..a-1 and b+1..2n have odd length. Token 1 is coprime to everything,
            // so team it with b + 1; then every free block has even length.
            used[1] = used[b + 1] = 1;
            out += "1 " + to_string(b + 1) + "\n";  // viz: special
        }
        int prev = 0;
        for (int v = 1; v <= 2 * n; v++) {
            if (used[v]) continue;
            if (prev == 0) {
                prev = v;
            } else {
                // Every free block has even length, so prev and v are neighbours: v = prev + 1.
                out += to_string(prev) + " " + to_string(v) + "\n";  // viz: pair
                prev = 0;
            }
        }
    }
    cout << out;
    return 0;
}
