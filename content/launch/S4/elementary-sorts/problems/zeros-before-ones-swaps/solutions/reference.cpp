#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    long long ones = 0;  // empty wagons (1s) seen so far, to the left
    long long swaps = 0;  // up to 10^5 * 10^5 = 10^10: does not fit in an int
    for (int i = 0; i < n; i++) {
        if (s[i] == '1') {
            ones++;  // viz: one
        } else {
            swaps += ones;  // viz: zero
        }
    }
    cout << swaps << "\n";
    return 0;
}
