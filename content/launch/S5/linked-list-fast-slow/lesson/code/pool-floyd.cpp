#include <bits/stdc++.h>
using namespace std;

// CP style: nodes are indices, nxt[i] is the next index, and -1 means null.
// The loop guard is the same as fast && fast->next, written for indices.
int cycleStart(const vector<int>& nxt, int head) {
    int slow = head, fast = head;
    while (fast != -1 && nxt[fast] != -1) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
        if (slow == fast) {
            slow = head;
            while (slow != fast) { slow = nxt[slow]; fast = nxt[fast]; }
            return slow;
        }
    }
    return -1;  // fast fell off the end: no cycle
}

int main() {
    vector<vector<int>> tests = {
        {1, 2, 3, 4, -1},       // 0 1 2 3 4, then null
        {1, 2, 3, 4, 2},        // 4 points back to 2
        {3, 0, 1, 1},           // 0 3 1 0 3 1 ...: 0 is on the cycle itself
        {-1},                   // one node, no cycle
    };
    for (const auto& nxt : tests) {
        int s = cycleStart(nxt, 0);
        cout << "n = " << nxt.size() << ": ";
        if (s == -1) cout << "no cycle\n";
        else cout << "cycle starts at index " << s << "\n";
    }
    return 0;
}
