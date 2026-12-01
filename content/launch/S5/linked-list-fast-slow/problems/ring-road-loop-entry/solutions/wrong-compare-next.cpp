#include <bits/stdc++.h>
using namespace std;

// The "stop one early" version: in phase 2 it walks until the NEXT stops are equal, so it gets
// the entry (the common next) and the closer (fast) in one loop. It breaks when the start is on the loop.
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
        int slow = s, fast = s;
        bool loop = false;
        while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];
            if (slow == fast) { loop = true; break; }
        }
        if (!loop) { out += "-1\n"; continue; }
        slow = s;
        while (nxt[slow] != nxt[fast]) {
            slow = nxt[slow];
            fast = nxt[fast];
        }
        out += to_string(nxt[slow]) + " " + to_string(fast) + "\n";
    }
    cout << out;
    return 0;
}
