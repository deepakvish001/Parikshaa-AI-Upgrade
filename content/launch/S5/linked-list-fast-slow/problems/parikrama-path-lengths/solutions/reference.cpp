#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the board after board i; 0 means the trail ends at an exit.
// Returns {mu, lam}: boards before the loop, and boards on the loop (lam = 0 if there is no loop).
pair<int, int> tailAndLoop(const vector<int>& nxt, int s) {
    int slow = s;
    int fast = s;
    bool met = false;
    // Floyd: slow moves 1 board, fast moves 2 boards.
    while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];  // viz: move
        if (slow == fast) {
            met = true;
            break;
        }
    }
    if (!met) {
        // No loop: every board on the trail is part of the approach.
        int length = 0;
        int cur = s;
        while (cur != 0) {
            length++;
            cur = nxt[cur];
        }
        return {length, 0};  // viz: noloop
    }
    // Loop length: walk once round the loop from the meeting board.
    int lam = 1;
    int cur = nxt[slow];
    while (cur != slow) {
        cur = nxt[cur];
        lam++;  // viz: lap
    }
    // Tail length: start one pointer lam boards ahead; when the gap is a whole loop they meet at the entry.
    int ahead = s;
    for (int i = 0; i < lam; i++) ahead = nxt[ahead];
    int behind = s;
    int mu = 0;
    while (behind != ahead) {
        behind = nxt[behind];
        ahead = nxt[ahead];
        mu++;  // viz: gap
    }
    return {mu, lam};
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
        pair<int, int> r = tailAndLoop(nxt, s);
        out += to_string(r.first) + " " + to_string(r.second) + "\n";
    }
    cout << out;
    return 0;
}
