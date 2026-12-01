#include <bits/stdc++.h>
using namespace std;

// Merges two sorted chains a and b (0 = empty) and returns the head. Slot 0 is the dummy: nxt[0] collects
// the merged chain. On equal room numbers the slip from a (the left half) goes first, so equal slips
// keep their old order.
int mergeChains(vector<int>& val, vector<int>& nxt, int a, int b) {
    int tail = 0;
    while (a != 0 && b != 0) {
        if (val[b] < val[a]) {
            nxt[tail] = b;
            tail = b;
            b = nxt[b];
        } else {
            nxt[tail] = a;
            tail = a;
            a = nxt[a];
        }
    }
    nxt[tail] = a != 0 ? a : b;
    return nxt[0];
}

// Sorts the chain from head by val, stable, by relinking. Returns the new head.
int sortList(vector<int>& val, vector<int>& nxt, int head) {
    if (head == 0 || nxt[head] == 0) {
        return head;  // viz: base
    }
    int slow = head, fast = nxt[head];
    while (fast != 0 && nxt[fast] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
    }
    int right = nxt[slow];  // the second half starts after slow
    nxt[slow] = 0;  // cut: the first half ends at slow
    int left = sortList(val, nxt, head);
    right = sortList(val, nxt, right);
    int merged = mergeChains(val, nxt, left, right);  // viz: combine
    return merged;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> val(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) {  // slip i hangs right before slip i + 1
            cin >> val[i];
            nxt[i] = i < n ? i + 1 : 0;
        }
        int head = sortList(val, nxt, 1);
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out += to_string(cur);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
