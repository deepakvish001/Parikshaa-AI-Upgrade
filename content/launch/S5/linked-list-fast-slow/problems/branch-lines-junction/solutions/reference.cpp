#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the station after station i; 0 means the line ends.
// pa walks line A and then line B; pb walks line B and then line A.
// Both walk lenA + lenB stations in total, so they reach the junction (or the end) together.
int firstCommon(const vector<int>& nxt, int a, int b) {
    int pa = a;
    int pb = b;
    while (pa != pb) {
        pa = (pa != 0) ? nxt[pa] : b;
        pb = (pb != 0) ? nxt[pb] : a;  // viz: step
    }
    if (pa == 0) {
        return -1;  // viz: none
    }
    return pa;  // viz: found
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, a, b;
        cin >> n >> a >> b;
        // The station codes are read but never compared: two stations can share a code.
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        out += to_string(firstCommon(nxt, a, b)) + "\n";
    }
    cout << out;
    return 0;
}
