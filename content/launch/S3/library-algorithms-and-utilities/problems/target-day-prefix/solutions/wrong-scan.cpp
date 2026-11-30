#include <bits/stdc++.h>
using namespace std;

// Bug (speed): correct, but every target adds the days up again from day 1. With 2 * 10^5
// days and 8 * 10^4 targets close to the grand total that is about 1.5 * 10^10 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    string out;
    for (int j = 0; j < q; j++) {
        long long t;
        cin >> t;
        long long run = 0;
        int day = -1;
        for (int i = 0; i < n; i++) {
            run += a[i];
            if (run >= t) {
                day = i + 1;
                break;
            }
        }
        out += day < 0 ? string("NEVER") : to_string(day);
        out += '\n';
    }
    cout << out;
    return 0;
}
