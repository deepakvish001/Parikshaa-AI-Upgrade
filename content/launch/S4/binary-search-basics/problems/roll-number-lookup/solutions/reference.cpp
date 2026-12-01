#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> r(n);
    for (int& v : r) cin >> v;
    string out;
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        int lo = 0, hi = n - 1;  // the roll, if it is here, sits in seats lo..hi (0-based)
        int pos = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;  // viz: probe
            if (r[mid] == x) {
                pos = mid + 1;  // seats are numbered from 1
                break;
            }
            if (r[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        out += to_string(pos);  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
