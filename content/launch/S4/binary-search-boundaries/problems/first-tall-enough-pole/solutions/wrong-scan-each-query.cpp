#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every request it walks the road from pole 1 until a pole is tall enough.
// When the answer is far down the road, or -1, that is O(n) per request: about 10^10 steps in the
// largest tests.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (auto &v : a) cin >> v;
    string out;
    while (q--) {
        int h;
        cin >> h;
        int ans = -1;
        for (int i = 0; i < n; i++) {
            if (a[i] >= h) {
                ans = i + 1;
                break;
            }
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
