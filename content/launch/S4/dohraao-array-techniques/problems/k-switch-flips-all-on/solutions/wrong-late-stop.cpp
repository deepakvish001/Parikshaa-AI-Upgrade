#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    // Bug: the press is marked to stop at lamp i + k + 1, so it covers k + 1 lamps.
    vector<int> stop(n + 2, 0);
    int cur = 0;
    long long presses = 0;
    for (int i = 0; i < n; i++) {
        cur ^= stop[i];
        if (((s[i] - '0') ^ cur) == 0) {
            if (i + k > n) {
                presses = -1;
                break;
            }
            presses++;
            cur ^= 1;
            stop[i + k + 1] ^= 1;
        }
    }
    cout << presses << '\n';
    return 0;
}
