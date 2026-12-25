#include <bits/stdc++.h>
using namespace std;

// Halt where the walk from head enters its circle, or 0 if the road ends.
static int entryHalt(const vector<int>& nxt, int head) {
    int slow = head, fast = head;
    while (true) {
        if (fast == 0 || nxt[fast] == 0) return 0;
        slow = nxt[slow], fast = nxt[nxt[fast]];  // viz: race
        if (fast != 0 && slow == fast) break;
    }
    slow = head;
    while (slow != fast) slow = nxt[slow], fast = nxt[fast];
    return slow;
}

static int stepsTo(const vector<int>& nxt, int head, int stop) {
    int steps = 0;
    while (head != stop) head = nxt[head], steps++;
    return steps;
}
// nxt[h] is the halt after h, 0 if the road ends. nxt[0] is unused.
int firstShared(const vector<int>& nxt, int a, int b) {
    int inA = entryHalt(nxt, a), inB = entryHalt(nxt, b);
    if ((inA == 0) != (inB == 0)) return 0;
    if (inA != inB) {
        int at = nxt[inA];
        while (at != inA && at != inB) at = nxt[at];
        return at == inB ? inA : 0;
    }
    if (inA != 0) return inA;
    int extra = stepsTo(nxt, a, inA) - stepsTo(nxt, b, inB);
    int x = a, y = b;
    while (extra > 0) x = nxt[x], extra--;  // viz: skip
    while (extra < 0) y = nxt[y], extra++;
    while (x != y) x = nxt[x], y = nxt[y];  // viz: pair
    return x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, a, b;
        cin >> n >> a >> b;
        vector<int> nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        cout << firstShared(nxt, a, b) << '\n';
    }
    return 0;
}
