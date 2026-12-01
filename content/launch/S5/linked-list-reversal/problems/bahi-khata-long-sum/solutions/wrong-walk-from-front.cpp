#include <bits/stdc++.h>
using namespace std;

// Walks from the first slip to the slip that is pos places from the end (0 = the units digit).
int digitFromEnd(vector<int>& val, vector<int>& nxt, int head, int len, int pos) {
    if (pos >= len) return 0;
    int cur = head;
    for (int step = 0; step < len - 1 - pos; step++) cur = nxt[cur];
    return val[cur];
}

// Correct but slow: no reversal. For every place it walks from the front again to find that place's
// digit, so the work is about (n^2 + m^2) / 2 steps. Each new digit is put in FRONT of the sum, so the
// sum comes out most significant first.
int addLists(vector<int>& val, vector<int>& nxt, int headA, int lenA, int headB, int lenB, int freeSlot) {
    int head = 0, carry = 0;
    for (int pos = 0; pos < max(lenA, lenB) || carry != 0; pos++) {
        int s = carry + digitFromEnd(val, nxt, headA, lenA, pos) + digitFromEnd(val, nxt, headB, lenB, pos);
        int node = freeSlot++;
        val[node] = s % 10;
        nxt[node] = head;
        head = node;
        carry = s / 10;
    }
    return head;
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
        for (int i = 0; i < n; i++) {
            val[i + 1] = av[i];
            nxt[i + 1] = an[i];
        }
        for (int j = 0; j < m; j++) {
            val[n + j + 1] = bv[j];
            nxt[n + j + 1] = bn[j] != 0 ? bn[j] + n : 0;
        }
        int head = addLists(val, nxt, ha, n, hb + n, m, n + m + 1);
        for (int cur = head; cur != 0; cur = nxt[cur]) out += char('0' + val[cur]);
        out += '\n';
    }
    cout << out;
    return 0;
}
