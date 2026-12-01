#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (auto &x : a) cin >> x;
        int best = *min_element(a.begin(), a.end());                           // viz: best
        int lo = 0, hi = 0, left = 0;
        for (int x : a) {
            if (x != best) {
                if (left == 0 || x < lo) lo = x;
                if (left == 0 || x > hi) hi = x;
                left++;                                                        // viz: keep
            }
        }
        // Nobody left (n = 1, or every time equal): the gap does not exist.
        out += (left > 0 ? to_string(hi - lo) : string("-1")) + "\n";         // viz: answer
    }
    cout << out;
    return 0;
}
