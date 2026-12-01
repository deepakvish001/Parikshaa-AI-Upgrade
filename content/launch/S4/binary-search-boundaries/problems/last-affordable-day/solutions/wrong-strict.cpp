#include <bits/stdc++.h>
using namespace std;

// Mistake: the condition is p[mid] < b, so a day whose price equals the budget counts as too costly.
// The statement says a price equal to the budget is affordable.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n);
    for (int& v : p) cin >> v;
    string out;
    for (int k = 0; k < q; k++) {
        int b;
        cin >> b;
        int ans = -1;
        int lo = 0, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (p[mid] < b) {
                ans = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        out += to_string(ans + 1) + "\n";
    }
    cout << out;
    return 0;
}
