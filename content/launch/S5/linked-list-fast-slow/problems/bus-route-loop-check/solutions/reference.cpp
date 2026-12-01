#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the stop after stop i (0 = the depot, where the route ends); stops are 1..n.
// Floyd: slow moves one stop per round, fast moves two. If the route ends, fast reaches
// the depot first. If it loops, fast laps slow inside the loop and they meet.
bool hasLoop(const vector<int>& nxt, int head) {
    int slow = head;
    int fast = head;  // viz: start
    while (fast != 0 && nxt[fast] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];  // viz: move
        if (slow == fast) {
            return true;  // viz: meet
        }
    }
    return false;  // viz: exit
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
