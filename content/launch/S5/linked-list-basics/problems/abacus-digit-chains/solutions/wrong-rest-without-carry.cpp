#include <bits/stdc++.h>
using namespace std;

// All digit nodes live in one array pool: node k holds the digit val[k] and the link nxt[k] (-1 = none).
vector<int> val, nxt;

int newNode(int d) {
    val.push_back(d);
    nxt.push_back(-1);
    return (int)val.size() - 1;
}

// Build a list from the digits in list order (units digit first) and return its head.
int buildList(const vector<int>& digits) {
    int dummy = newNode(0), tail = dummy;
    for (int d : digits) {
        int k = newNode(d);
        nxt[tail] = k;
        tail = k;
    }
    return nxt[dummy];
}

// a and b are the heads of two digit lists, units digit first. Returns the head of a new
// list with the digits of the sum, units digit first. A dummy head and a tail make each
// append O(1).
int addLists(int a, int b) {
    int dummy = newNode(0), tail = dummy;
    int carry = 0;
    while (a != -1 && b != -1) {
        int s = val[a] + val[b] + carry;
        carry = s / 10;
        int k = newNode(s % 10);
        nxt[tail] = k;
        tail = k;
        a = nxt[a];
        b = nxt[b];
    }
    // Copy the rest of the longer number.
    int rest = a != -1 ? a : b;
    while (rest != -1) {
        int k = newNode(val[rest]);  // BUG: the carry is not added to these digits (99 + 1 gives 0 9 1)
        nxt[tail] = k;
        tail = k;
        rest = nxt[rest];
    }
    if (carry > 0) {
        int k = newNode(carry);
        nxt[tail] = k;
        tail = k;
    }
    return nxt[dummy];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int la, lb;
        cin >> la >> lb;
        vector<int> da(la), db(lb);
        for (auto& d : da) cin >> d;
        for (auto& d : db) cin >> d;
        val.clear();
        nxt.clear();
        int a = buildList(da), b = buildList(db);
        int head = addLists(a, b);
        for (int k = head; k != -1; k = nxt[k]) {
            out += char('0' + val[k]);
            out += nxt[k] != -1 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
