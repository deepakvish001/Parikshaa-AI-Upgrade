#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    // stop[j] = 1 when a press that started at j - k stops covering lamps at lamp j
    vector<int> stop(n + 1, 0);
    int cur = 0;          // parity of the presses that cover lamp i: 1 means lamp i is flipped
    long long presses = 0;
    for (int i = 0; i < n; i++) {
        cur ^= stop[i];
        int now = (s[i] - '0') ^ cur;   // viz: look
        if (now == 0) {
            if (i + k > n) {
                presses = -1;
                break;
            }
            presses++;
            cur ^= 1;
            stop[i + k] ^= 1;   // viz: press
        }
    }
    cout << presses << '\n';
    return 0;
}
