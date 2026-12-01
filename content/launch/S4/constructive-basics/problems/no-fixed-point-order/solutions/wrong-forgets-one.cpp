#include <bits/stdc++.h>
using namespace std;

// Mistake: the shift by one is right for n >= 2, but n = 1 is never handled. The formula gives
// 1 % 1 + 1 = 1, so it prints "1": the only student checks their own copy, instead of -1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        for (int i = 1; i <= n; i++) {
            out += to_string(i % n + 1);
            out += (i == n ? '\n' : ' ');
        }
    }
    cout << out;
    return 0;
}
