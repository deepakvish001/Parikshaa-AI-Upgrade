#include <bits/stdc++.h>
using namespace std;

// Mistake: thinks entries can only cancel in +k, -k pairs, so every odd n prints -1.
// But 1 + 2 - 3 = 0 shows 3 entries can cancel without a pair.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        if (n % 2 == 1) {
            out += "-1\n";
            continue;
        }
        for (int k = 1; k <= n / 2; k++) {
            out += to_string(k) + " " + to_string(-k);
            out += (k < n / 2 ? ' ' : '\n');
        }
    }
    cout << out;
    return 0;
}
