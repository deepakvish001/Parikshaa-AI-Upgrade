#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the bulb after bulb i (0 = none). Groups of k from the front: group 1 is flipped, group 2 kept,
// group 3 flipped, and so on. A short last group follows the same turn. Slot 0 is the dummy before bulb 1.
int flipAlternate(vector<int>& nxt, int head, int k) {
    nxt[0] = head;
    int groupPrev = 0;  // the last bulb before the current group
    bool flip = true;
    while (nxt[groupPrev] != 0) {
        if (flip) {
            int first = nxt[groupPrev];  // the group's old first bulb, its last after the flip
            int prev = 0, cur = first, count = 0;
            while (cur != 0 && count < k) {  // a short group is flipped too
                int after = nxt[cur];
                nxt[cur] = prev;  // viz: turn
                prev = cur;
                cur = after;
                count++;
            }
            nxt[groupPrev] = prev;  // the part before leads into the flipped group
            nxt[first] = cur;  // viz: join
            groupPrev = first;
        } else {
            int count = 0;
            while (nxt[groupPrev] != 0 && count < k) {  // walk over the kept group
                groupPrev = nxt[groupPrev];  // viz: keep
                count++;
            }
        }
        flip = !flip;
    }
    return nxt[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k, head;
        cin >> n >> k >> head;
        vector<int> nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = flipAlternate(nxt, head, k);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(cur);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
