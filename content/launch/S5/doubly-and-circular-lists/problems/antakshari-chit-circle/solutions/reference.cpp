#include <bits/stdc++.h>
using namespace std;

vector<int> leaveOrder(int n, const vector<long long>& chits) {
    // Friends 1..n sit in a circle: a circular doubly linked list in two arrays.
    vector<int> nxt(n + 1), prv(n + 1);
    for (int p = 1; p <= n; p++) {
        nxt[p] = p % n + 1;
        prv[p] = (p - 2 + n) % n + 1;
    }
    int cur = 1;
    long long r = n;
    vector<int> order;
    order.reserve(n);
    for (long long k : chits) {
        // Counting k people from cur (cur says 1) lands m = (k - 1) mod r places ahead.
        // On a circle of r people, m places ahead is also r - m places back: walk the shorter way.
        long long m = (k - 1) % r;
        if (m <= r - m) {
            for (long long s = 0; s < m; s++) cur = nxt[cur];
        } else {
            for (long long s = 0; s < r - m; s++) cur = prv[cur];
        }
        int victim = cur;  // viz: pick
        order.push_back(victim);
        // Unlink the victim in O(1); the next round starts at the friend after it.
        int before = prv[victim], after = nxt[victim];
        nxt[before] = after;
        prv[after] = before;
        cur = after;
        r--;
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> chits(n);
    for (auto& k : chits) cin >> k;
    vector<int> order = leaveOrder(n, chits);
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(order[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
