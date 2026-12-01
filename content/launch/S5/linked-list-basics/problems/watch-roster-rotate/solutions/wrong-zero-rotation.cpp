#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the guard after guard i on the roster (0 = none); guards are 1..n.
// Moves the last guard to the top k times, in O(n) for any k, and returns the new first guard.
int rotateRight(vector<int>& nxt, int head, long long k) {
    // Step 1: walk to the last guard and count the guards.
    long long n = 1;
    int tail = head;
    while (nxt[tail] != 0) {
        tail = nxt[tail];
        n++;
    }
    // Step 2: k full turns change nothing, so only k % n moves matter.
    long long r = k % n;
    // BUG: no check for r == 0. Then newTail is the last guard, newHead is 0 (none), and the roster is lost.
    // Step 3: the new last guard is the (n - r)-th guard from the top.
    int newTail = head;
    for (long long i = 0; i < n - r - 1; i++) {
        newTail = nxt[newTail];
    }
    int newHead = nxt[newTail];
    // Step 4: cut after newTail and hang the old top part after the old last guard.
    nxt[newTail] = 0;
    nxt[tail] = head;
    return newHead;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head;
        long long k;
        cin >> n >> head >> k;
        vector<int> badge(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> badge[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        head = rotateRight(nxt, head, k);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(badge[cur]);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
