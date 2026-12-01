#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the stop after stop i; 0 means the route ends at the depot.
int loopEntry(const vector<int>& nxt, int s) {
    int slow = s;
    int fast = s;
    // Phase 1: slow moves 1 stop, fast moves 2 stops, until they meet or fast falls off the end.
    while (true) {
        if (nxt[fast] == 0 || nxt[nxt[fast]] == 0) {
            return -1;  // viz: none
        }
        slow = nxt[slow];
        fast = nxt[nxt[fast]];  // viz: move
        if (slow == fast) {
            break;  // viz: meet
        }
    }
    // Phase 2: slow goes back to the start; both move 1 stop. They meet at the loop entry.
    slow = s;
    while (slow != fast) {
        slow = nxt[slow]; fast = nxt[fast];  // viz: walk
    }
    return slow;  // viz: entry
}

// Walk round the loop once: the stop whose arrow points back to entry closes the ring.
int loopCloser(const vector<int>& nxt, int entry) {
    int cur = entry;
    while (nxt[cur] != entry) cur = nxt[cur];
    return cur;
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
        int entry = loopEntry(nxt, s);
        if (entry == -1) {
            out += "-1\n";
        } else {
            out += to_string(entry) + " " + to_string(loopCloser(nxt, entry)) + "\n";
        }
    }
    cout << out;
    return 0;
}
