#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the desk that desk i sends you to; 0 means desk i stamps the form.
int firstRepeat(const vector<int>& nxt, int s) {
    int n = (int)nxt.size() - 1;
    vector<bool> seen(n + 1, false);  // a fresh array for every visit
    int cur = s;
    while (cur != 0) {
        if (seen[cur]) {
            return cur;  // viz: repeat
        }
        seen[cur] = true;  // viz: visit
        cur = nxt[cur];
    }
    return -1;  // viz: stamp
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
