#include <bits/stdc++.h>
using namespace std;

bool hasLoop(const vector<int>& nxt, int head) {
    int slow = head, fast = head;
    while (fast != 0 && nxt[fast] != 0) {
        // BUG: compares before moving. Both start on head, so the first test is always true
        // and every route with at least two stops is called a loop.
        if (slow == fast) return true;
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head;
        cin >> n >> head;
        vector<int> nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        out += hasLoop(nxt, head) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
