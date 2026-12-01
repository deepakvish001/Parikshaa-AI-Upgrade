#include <bits/stdc++.h>
using namespace std;

bool seen[100005];  // BUG: one global array for all visits, never cleared between them

int firstRepeat(const vector<int>& nxt, int s) {
    int cur = s;
    while (cur != 0) {
        if (seen[cur]) return cur;
        seen[cur] = true;
        cur = nxt[cur];
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, s;
        cin >> n >> s;
        vector<int> nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        out += to_string(firstRepeat(nxt, s));
        out += '\n';
    }
    cout << out;
    return 0;
}
