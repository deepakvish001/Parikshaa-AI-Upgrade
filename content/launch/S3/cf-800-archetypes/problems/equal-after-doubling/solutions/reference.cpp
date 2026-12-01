#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> odd(n), ex(n);
        for (int i = 0; i < n; i++) {
            int x;
            cin >> x;
            // Write x = odd * 2^e with an odd part. Doubling only raises e.
            int e = 0;
            while (x % 2 == 0) { x /= 2; e++; }
            odd[i] = x; ex[i] = e;                                             // viz: strip
        }
        bool same = true;
        int top = 0;
        for (int i = 0; i < n; i++) {
            if (odd[i] != odd[0]) same = false;
            top = max(top, ex[i]);
        }
        long long moves = 0;
        for (int i = 0; i < n; i++) moves += top - ex[i];
        out += (same ? to_string(moves) : string("-1")) + "\n";               // viz: answer
    }
    cout << out;
    return 0;
}
