#include <bits/stdc++.h>
using namespace std;

// Mistake: checks the bound but then prints the full alternating row 1010... without looking at
// k, so it parks (n + 1) / 2 scooters even when fewer were asked for.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        if (k > (n + 1) / 2) {
            out += "-1\n";
            continue;
        }
        for (int i = 0; i < n; i++) out += (i % 2 == 0 ? '1' : '0');
        out += '\n';
    }
    cout << out;
    return 0;
}
