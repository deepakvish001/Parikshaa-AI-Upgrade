#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    string out;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        // The lesson's template, exactly as the statement shows it, with a counter of looks.
        int lo = 0, hi = n - 1;
        int looks = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            looks++;  // viz: look
            if (a[mid] == x) break;  // found: this look counts too
            if (a[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        out += to_string(looks);  // viz: done
        out += '\n';
    }
    cout << out;
    return 0;
}
