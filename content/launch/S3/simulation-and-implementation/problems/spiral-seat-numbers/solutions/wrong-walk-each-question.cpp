#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Bug: correct, but slow. For every question it walks the spiral from seat 1,
// 1 seat at a time, without storing the hall. A seat near the centre of a
// 10^9 x 10^9 hall is about 10^18 steps away.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    ll n, m;
    int q;
    cin >> n >> m >> q;
    string out;
    for (int i = 0; i < q; i++) {
        string kind;
        ll a, b = 0;
        cin >> kind >> a;
        if (kind == "P") cin >> b;
        ll top = 1, bottom = n, left = 1, right = m, r = 1, c = 1, k = 1;
        int dir = 0;  // 0 right, 1 down, 2 left, 3 up
        while (kind == "P" ? !(r == a && c == b) : k != a) {
            if (dir == 0) { if (c < right) c++; else { top++; dir = 1; r++; } }
            else if (dir == 1) { if (r < bottom) r++; else { right--; dir = 2; c--; } }
            else if (dir == 2) { if (c > left) c--; else { bottom--; dir = 3; r--; } }
            else { if (r > top) r--; else { left++; dir = 0; c++; } }
            k++;
        }
        out += kind == "P" ? to_string(k) + "\n" : to_string(r) + " " + to_string(c) + "\n";
    }
    cout << out;
    return 0;
}
