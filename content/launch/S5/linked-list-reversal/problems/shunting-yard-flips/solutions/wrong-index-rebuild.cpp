#include <bits/stdc++.h>
using namespace std;

// Treats the rake like an array: coachAt(i) walks from the front to place i every time it is called.
int coachAt(const vector<int>& nxt, int place) {
    int cur = nxt[0];
    for (int i = 1; i < place; i++) cur = nxt[cur];
    return cur;
}

// Correct but slow: works out which old place lands at each new place, fetches every coach with coachAt
// (a walk from the front each time), and relinks the whole rake. That is O(n^2) per operation, about
// 2000 * 2000 * 1000 = 4 * 10^9 steps for 2000 operations on 2000 coaches.
void shunt(vector<int>& nxt, int n, int l, int r, int p) {
    int len = r - l + 1;
    vector<int> order;
    order.reserve(n);
    auto restPlace = [&](int j) { return j < l ? j : j + len; };  // j-th coach of the rake that is left
    for (int j = 1; j <= p; j++) order.push_back(coachAt(nxt, restPlace(j)));
    for (int i = r; i >= l; i--) order.push_back(coachAt(nxt, i));
    for (int j = p + 1; j <= n - len; j++) order.push_back(coachAt(nxt, restPlace(j)));
    nxt[0] = order[0];
    for (int i = 0; i < n; i++) nxt[order[i]] = i + 1 < n ? order[i + 1] : 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, q, head;
        cin >> n >> q >> head;
        vector<int> nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        nxt[0] = head;
        while (q--) {
            int l, r, p;
            cin >> l >> r >> p;
            shunt(nxt, n, l, r, p);
        }
        for (int cur = nxt[0]; cur != 0; cur = nxt[cur]) {
            out += to_string(cur);
            out += nxt[cur] != 0 ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
