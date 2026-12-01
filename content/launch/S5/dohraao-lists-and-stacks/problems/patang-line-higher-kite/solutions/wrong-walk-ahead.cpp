#include <bits/stdc++.h>
using namespace std;

// Slow idea (right answers, too slow): from every kite, follow the next links until a higher kite.
// When no kite is ever higher later (heights fall along the string), every walk goes to the end:
// about n^2 / 2 = 1.8 * 10^9 link steps for n = 6 * 10^4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, head;
    cin >> n >> head;
    vector<int> nxt(n + 1, 0), h(n + 1, 0);
    for (int k = 1; k <= n; k++) cin >> nxt[k];
    for (int k = 1; k <= n; k++) cin >> h[k];
    vector<int> gap(n + 1, 0);
    for (int k = 1; k <= n; k++) {
        int steps = 1;
        for (int j = nxt[k]; j != 0; j = nxt[j], steps++) {
            if (h[j] > h[k]) {
                gap[k] = steps;
                break;
            }
        }
    }
    string out;
    for (int k = 1; k <= n; k++) {
        if (k > 1) out += ' ';
        out += to_string(gap[k]);
    }
    out += '\n';
    cout << out;
    return 0;
}
