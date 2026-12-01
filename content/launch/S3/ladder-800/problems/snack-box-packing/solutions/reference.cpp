#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long x, y, c;  // x + 2y reaches 3 * 10^9: 64-bit
        cin >> x >> y >> c;
        long long half = c / 2;
        long long bySpace = (x + 2 * y + c - 1) / c;
        long long byBig = (y + half - 1) / half;                               // viz: bounds
        long long boxes = max(bySpace, byBig);
        out += to_string(boxes) + "\n";                                        // viz: answer
    }
    cout << out;
    return 0;
}
