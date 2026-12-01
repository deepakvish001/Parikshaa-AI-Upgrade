#include <bits/stdc++.h>
using namespace std;

// The row is a doubly linked list (prv / nxt). Every pair of neighbours goes into a min-heap
// as (difference, left, right); the left index breaks ties, because the row keeps its order.
// A heap entry is stale once one of its two students has left; it is skipped when popped.
// Breaks ties between equal differences by the rightmost pair instead of the leftmost one.
vector<pair<int, int>> partnerPairs(const vector<long long>& h) {
    int n = h.size();
    vector<int> prv(n), nxt(n);
    for (int i = 0; i < n; i++) {
        prv[i] = i - 1;
        nxt[i] = i + 1 < n ? i + 1 : -1;
    }
    vector<char> alive(n, 1);
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<>> heap;
    for (int i = 0; i + 1 < n; i++) heap.emplace(llabs(h[i + 1] - h[i]), -i, i + 1);
    int leftInRow = n;
    vector<pair<int, int>> pairs;
    while (leftInRow >= 2) {
        auto [d, nl, r] = heap.top();
        int l = -nl;
        heap.pop();
        if (!(alive[l] && alive[r])) {
            int stale = l;
            (void)stale;
            continue;
        }
        pairs.push_back({l + 1, r + 1});
        alive[l] = alive[r] = 0;
        leftInRow -= 2;
        int p = prv[l], q = nxt[r];
        if (p != -1) nxt[p] = q;
        if (q != -1) prv[q] = p;
        if (p != -1 && q != -1) {
            heap.emplace(llabs(h[q] - h[p]), -p, q);
        }
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    string out;
    for (auto& pr : partnerPairs(h)) {
        out += to_string(pr.first);
        out += ' ';
        out += to_string(pr.second);
        out += '\n';
    }
    cout << out;
    return 0;
}
