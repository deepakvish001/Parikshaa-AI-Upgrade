#include <bits/stdc++.h>
using namespace std;

// Turns every arrow of the chain from head around and returns the new head (0 = empty chain).
int reverseChain(vector<int>& nxt, int head) {
    int prev = 0, cur = head;
    while (cur != 0) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    return prev;
}

// val[i] is the digit on slip i, nxt[i] the next slip (0 = none); both numbers start with the most
// significant digit. Slots freeSlot, freeSlot + 1, ... are unused: the slips of the sum are made there.
// Returns the first slip of the sum, most significant digit first.
int addLists(vector<int>& val, vector<int>& nxt, int headA, int headB, int freeSlot) {
    int a = reverseChain(nxt, headA);  // now the units digit comes first
    int b = reverseChain(nxt, headB);
    int dummy = freeSlot++;  // a dummy slip before the sum, so appending needs no special case
    nxt[dummy] = 0;
    int tail = dummy, carry = 0;
    while (a != 0 || b != 0 || carry != 0) {
        int s = carry;
        if (a != 0) {
            s += val[a];
            a = nxt[a];
        }
        if (b != 0) {
            s += val[b];
            b = nxt[b];
        }
        int node = freeSlot++;
        val[node] = s % 10;
        nxt[node] = 0;
        carry = s / 10;
        nxt[tail] = node;  // viz: digit
        tail = node;
    }
    int headSum = reverseChain(nxt, nxt[dummy]);  // viz: done
    return headSum;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, ha;
        cin >> n >> ha;
        vector<int> av(n), an(n);
        for (auto& x : av) cin >> x;
        for (auto& x : an) cin >> x;
        int m, hb;
        cin >> m >> hb;
        vector<int> bv(m), bn(m);
        for (auto& x : bv) cin >> x;
        for (auto& x : bn) cin >> x;
        int size = n + m + max(n, m) + 3;
        vector<int> val(size, 0), nxt(size, 0);
        for (int i = 0; i < n; i++) {  // slips of the first number are 1..n
            val[i + 1] = av[i];
            nxt[i + 1] = an[i];
        }
        for (int j = 0; j < m; j++) {  // slips of the second number are n + 1 .. n + m
            val[n + j + 1] = bv[j];
            nxt[n + j + 1] = bn[j] != 0 ? bn[j] + n : 0;
        }
        int head = addLists(val, nxt, ha, hb + n, n + m + 1);
        for (int cur = head; cur != 0; cur = nxt[cur]) out += char('0' + val[cur]);
        out += '\n';
    }
    cout << out;
    return 0;
}
