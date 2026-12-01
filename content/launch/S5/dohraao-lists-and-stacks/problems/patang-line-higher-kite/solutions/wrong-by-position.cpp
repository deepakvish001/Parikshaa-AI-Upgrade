#include <bits/stdc++.h>
using namespace std;

// Mistake: computes the right gaps but prints them in the order of the string, not by kite number.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, head;
    cin >> n >> head;
    vector<int> nxt(n + 1, 0), h(n + 1, 0);
    for (int k = 1; k <= n; k++) cin >> nxt[k];
    for (int k = 1; k <= n; k++) cin >> h[k];
    vector<int> kites;
    for (int k = head; k != 0; k = nxt[k]) kites.push_back(k);
    vector<int> gapAt(n, 0), stk;
    for (int pos = 0; pos < n; pos++) {
        int cur = h[kites[pos]];
        while (!stk.empty() && h[kites[stk.back()]] < cur) {
            gapAt[stk.back()] = pos - stk.back();
            stk.pop_back();
        }
        stk.push_back(pos);
    }
    string out;
    for (int pos = 0; pos < n; pos++) {
        if (pos) out += ' ';
        out += to_string(gapAt[pos]);
    }
    out += '\n';
    cout << out;
    return 0;
}
