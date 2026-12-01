#include <bits/stdc++.h>
using namespace std;

// The start is person 1. Make at most k - 1 moves, but stop as soon as cur is 0 (null):
// following an arrow out of 0 would mean reading a person who does not exist.
int kthValue(int start, int k, const vector<int>& val, const vector<int>& nxt) {
    int cur = start;
    int steps = 0;
    while (steps < k - 1 && cur != 0) {
        cur = nxt[cur];  // viz: move
        steps++;
    }
    int ans = (cur == 0) ? -1 : val[cur];  // viz: answer
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    // Index 0 is the null student; real students are 1..n.
    vector<int> val(n + 1, 0), nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    string out;
    while (q--) {
        int s, k;
        cin >> s >> k;
        int ans = kthValue(s, k, val, nxt);
        out += (ans == -1 ? string("none") : to_string(ans));
        out += '\n';
    }
    cout << out;
    return 0;
}
