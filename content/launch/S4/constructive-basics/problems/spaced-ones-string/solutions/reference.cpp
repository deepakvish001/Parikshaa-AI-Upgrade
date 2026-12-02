#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int c = 1; c <= t; c++) {
        int n, k;
        cin >> n >> k;  // viz: case
        // k scooters with a gap between each 2 need at least 2k - 1 slots.
        if (k > (n + 1) / 2) {
            out += "-1\n";  // viz: none
            continue;
        }
        // Fill from the left: scooters in slots 1, 3, 5, ... (0-based 0, 2, 4, ...).
        string s(n, '0');
        for (int j = 0; j < k; j++) {
            s[2 * j] = '1';  // viz: place
        }
        out += s;
        out += '\n';
    }
    cout << out;
    return 0;
}
