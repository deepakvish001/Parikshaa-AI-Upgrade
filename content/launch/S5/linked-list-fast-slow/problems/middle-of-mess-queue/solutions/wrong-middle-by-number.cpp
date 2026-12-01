#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head;
        cin >> n >> head;
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        // BUG: student number n / 2 + 1 is the middle of the NUMBERS 1..n, not of the queue.
        // The numbers are only labels; the queue order comes from head and next.
        out += to_string(val[n / 2 + 1]);
        out += '\n';
    }
    cout << out;
    return 0;
}
