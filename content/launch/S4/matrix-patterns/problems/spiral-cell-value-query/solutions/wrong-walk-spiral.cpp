#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every query it walks the spiral cell by cell with the 4 boundaries
// top, bottom, left, right, counting until it reaches (r, c). A query deep inside a
// 10^4 by 10^4 board takes about 10^8 steps, and there are up to 3 * 10^4 queries.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m;
    int q;
    cin >> n >> m >> q;
    string out;
    while (q--) {
        long long r, c;
        cin >> r >> c;
        long long top = 1, bottom = n, left = 1, right = m, num = 0, ans = -1;
        while (ans < 0) {
            for (long long x = left; x <= right && ans < 0; x++) {
                num++;
                if (top == r && x == c) ans = num;
            }
            top++;
            for (long long y = top; y <= bottom && ans < 0; y++) {
                num++;
                if (y == r && right == c) ans = num;
            }
            right--;
            if (top <= bottom)
                for (long long x = right; x >= left && ans < 0; x--) {
                    num++;
                    if (bottom == r && x == c) ans = num;
                }
            bottom--;
            if (left <= right)
                for (long long y = bottom; y >= top && ans < 0; y--) {
                    num++;
                    if (y == r && left == c) ans = num;
                }
            left++;
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
