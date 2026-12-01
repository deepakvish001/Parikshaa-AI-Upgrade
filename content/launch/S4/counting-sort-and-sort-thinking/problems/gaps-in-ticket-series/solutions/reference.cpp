#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n);
    for (int i = 0; i < n; i++) cin >> t[i];
    sort(t.begin(), t.end());
    // After sorting, a missing number can only sit between 2 neighbours a < b: it is a + 1 .. b - 1.
    // Tickets are at most 10^9, so a + 1 fits in an int.
    string out;
    for (int i = 1; i < n; i++) {
        int a = t[i - 1], b = t[i];  // viz: pair
        for (int x = a + 1; x < b; x++) {
            if (!out.empty()) out += ' ';
            out += to_string(x);  // viz: gap
        }
    }
    if (out.empty()) out = "NONE";
    cout << out << "\n";
    return 0;
}
