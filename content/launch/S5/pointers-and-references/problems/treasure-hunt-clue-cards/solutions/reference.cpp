#include <bits/stdc++.h>
using namespace std;

// Follow the arrows from start. Card 0 means "no next card" (null).
vector<int> walkChain(int start, const vector<int>& val, const vector<int>& nxt) {
    vector<int> seen;
    int cur = start;  // viz: start
    while (cur != 0) {
        // cur is a real card here, so reading val[cur] and nxt[cur] is safe.
        seen.push_back(val[cur]);  // viz: visit
        cur = nxt[cur];
    }
    return seen;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    cin >> n >> s;
    // Index 0 is the null card: it is never read, it only keeps the cards at 1..n.
    vector<int> val(n + 1, 0), nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    vector<int> seen = walkChain(s, val, nxt);
    string out;
    for (size_t i = 0; i < seen.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(seen[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
