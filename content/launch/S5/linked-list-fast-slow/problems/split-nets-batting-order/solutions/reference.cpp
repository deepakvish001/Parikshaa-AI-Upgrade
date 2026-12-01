#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the player after player i (0 = none); players are 1..n.
// Cuts the order after the first half (which gets the extra player when n is odd)
// and returns the first player of the second half (0 if it is empty).
int splitHalves(vector<int>& nxt, int head) {
    int slow = head;
    int fast = head;  // viz: start
    // First-middle loop: slow stops on the LAST player of the first half.
    while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];  // viz: move
    }
    int second = nxt[slow];
    nxt[slow] = 0;  // viz: cut
    return second;
}

void printHalf(const vector<int>& val, const vector<int>& nxt, int cur, string& out) {
    if (cur == 0) {
        out += "empty\n";
        return;
    }
    for (; cur != 0; cur = nxt[cur]) {
        out += to_string(val[cur]);
        out += nxt[cur] != 0 ? ' ' : '\n';
    }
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
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> val[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        int second = splitHalves(nxt, head);
        printHalf(val, nxt, head, out);
        printHalf(val, nxt, second, out);
    }
    cout << out;
    return 0;
}
