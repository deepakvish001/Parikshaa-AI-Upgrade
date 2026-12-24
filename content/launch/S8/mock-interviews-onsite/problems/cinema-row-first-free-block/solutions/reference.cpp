#include <bits/stdc++.h>
using namespace std;

struct Row {
    struct Node {
        int left = 0, right = 0, best = 0, lazy = -1;
    };
    vector<Node> t;
    Row(int n) : t(4 * n) { fill(1, n, 1); }
    void fill(int node, int len, int isFree) {
        t[node].left = t[node].right = t[node].best = isFree ? len : 0;
        t[node].lazy = isFree;
    }
    void push(int node, int lo, int mid, int hi) {
        if (t[node].lazy < 0) return;
        fill(2 * node, mid - lo + 1, t[node].lazy);
        fill(2 * node + 1, hi - mid, t[node].lazy);
        t[node].lazy = -1;
    }
    void paint(int node, int lo, int hi, int a, int b, int isFree) {
        if (a <= lo && hi <= b) {
            fill(node, hi - lo + 1, isFree);
            return;
        }
        int mid = (lo + hi) / 2;
        push(node, lo, mid, hi);
        if (a <= mid) paint(2 * node, lo, mid, a, b, isFree);
        if (b > mid) paint(2 * node + 1, mid + 1, hi, a, b, isFree);
        const Node &x = t[2 * node], &y = t[2 * node + 1];
        t[node].left = x.left < mid - lo + 1 ? x.left : x.left + y.left;
        t[node].right = y.right < hi - mid ? y.right : y.right + x.right;
        t[node].best = std::max({x.best, y.best, x.right + y.left});
    }
    int first(int node, int lo, int hi, int k) {
        if (lo == hi) return lo;
        int mid = (lo + hi) / 2;
        push(node, lo, mid, hi);
        if (t[2 * node].best >= k) return first(2 * node, lo, mid, k);
        if (t[2 * node].right + t[2 * node + 1].left >= k) return mid - t[2 * node].right + 1;
        return first(2 * node + 1, mid + 1, hi, k);
    }
};

struct Request {
    char kind;
    int x, k;
};

// Return the answers of the 'B' requests.
vector<int> seatDesk(int n, const vector<Request>& ops) {
    Row row(n);
    vector<int> out;
    for (const Request& r : ops) {
        if (r.kind == 'B') {
            int seat = row.t[1].best >= r.k ? row.first(1, 1, n, r.k) : 0;
            if (seat) row.paint(1, 1, n, seat, seat + r.k - 1, 0);
            out.push_back(seat);
        } else {
            row.paint(1, 1, n, r.x, r.x + r.k - 1, 1);
        }  // viz: request
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<Request> ops(q, {'B', 0, 0});
    for (Request& r : ops) {
        cin >> r.kind;
        if (r.kind == 'L') cin >> r.x;
        cin >> r.k;
    }
    for (int v : seatDesk(n, ops)) cout << v << ' ';
    cout << '\n';
    return 0;
}
