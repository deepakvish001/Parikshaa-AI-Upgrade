#include <bits/stdc++.h>
using namespace std;

// Right totals, wrong layout: prints every total on its own line, the usual habit for
// multi-test problems. The ticker needs all totals on 1 line, separated by spaces.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        long long total = 0;
        for (int i = 0; i < n; i++) {
            int w;
            cin >> w;
            total += w;
        }
        out += to_string(total) + "\n";
    }
    cout << out;
    return 0;
}
