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
        // 64-bit counts, and a fresh array for every shipment.
        long long cnt[101] = {0};
        for (int i = 0; i < n; i++) {
            int c;
            long long a;
            cin >> c >> a;
            cnt[c] += a;                                                       // viz: add
        }
        long long pairs = 0, extra = 0;
        for (int c = 1; c <= 100; c++) {
            pairs += cnt[c] / 2;
            extra += cnt[c] % 2;
        }
        out += to_string(pairs) + " " + to_string(extra) + "\n";              // viz: answer
    }
    cout << out;
    return 0;
}
