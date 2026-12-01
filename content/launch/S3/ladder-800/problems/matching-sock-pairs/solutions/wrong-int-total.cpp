#include <bits/stdc++.h>
using namespace std;

// Right idea, but every count is an int. A colour total or the number of pairs
// above 2147483647 wraps around.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        int cnt[101] = {0};
        for (int i = 0; i < n; i++) {
            int c, a;
            cin >> c >> a;
            cnt[c] += a;
        }
        int pairs = 0, extra = 0;
        for (int c = 1; c <= 100; c++) {
            pairs += cnt[c] / 2;
            extra += cnt[c] % 2;
        }
        out += to_string(pairs) + " " + to_string(extra) + "\n";
    }
    cout << out;
    return 0;
}
