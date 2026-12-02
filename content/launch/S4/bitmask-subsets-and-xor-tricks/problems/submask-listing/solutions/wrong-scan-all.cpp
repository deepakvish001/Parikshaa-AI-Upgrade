#include <bits/stdc++.h>
using namespace std;

// Mistake: tries every s from m down to 0 and keeps those with (s & m) == s. The answer is
// right, but each mask costs m + 1 steps, up to 2^20, even when it has only 2 submasks:
// about 10^10 steps for 2 * 10^4 masks with a high bit.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int k = 0; k < q; k++) {
        int m;
        cin >> m;
        vector<int> subs;
        for (int s = m; s >= 0; s--)
            if ((s & m) == s) subs.push_back(s);
        out += to_string(subs.size()) + "\n";
        for (size_t i = 0; i < subs.size(); i++) {
            if (i) out += ' ';
            out += to_string(subs[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
