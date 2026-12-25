#include <bits/stdc++.h>
using namespace std;

struct Event {
    int kind, l, r;
    long long v;  // type 3: l is p and v is k
};

struct Tree {
    int size = 1;
    vector<long long> top, add, low;
    void apply(int node, long long a, long long b) {
        top[node] = std::max<long long>((int)(top[node] + a), b);
        add[node] += a;
        low[node] = std::max(low[node] + a, b);
    }
    void push(int node) {
        if (add[node] || low[node]) {
            apply(2 * node, add[node], low[node]);
            apply(2 * node + 1, add[node], low[node]);
            add[node] = low[node] = 0;
        }
    }
    void change(int node, int first, int last, int l, int r, long long a) {
        if (r < first || last < l) return;
        if (l <= first && last <= r) {
            apply(node, a, 0);
            return;
        }
        push(node);
        int mid = (first + last) / 2;
        change(2 * node, first, mid, l, r, a);
        change(2 * node + 1, mid + 1, last, l, r, a);
        top[node] = std::max(top[2 * node], top[2 * node + 1]);
    }
    int search(int node, int first, int last, int p, long long k) {
        if (last < p || top[node] < k) return -1;
        if (first == last) return first;
        push(node);
        int mid = (first + last) / 2;
        int found = search(2 * node, first, mid, p, k);
        return found >= 0 ? found : search(2 * node + 1, mid + 1, last, p, k);
    }
};

// Event {1 or 2, l, r, v}, or {3, p, 0, k}. Return the answers of type 3.
vector<int> nextLoaded(const vector<int>& tickets, const vector<Event>& events) {
    int n = tickets.size();
    Tree tree;
    while (tree.size < n) tree.size *= 2;
    int size = tree.size;
    tree.top.assign(2 * size, -1);
    tree.add.assign(2 * size, 0);
    tree.low.assign(2 * size, 0);
    for (int i = 0; i < n; i++) tree.top[size + i] = tickets[i];
    for (int node = size - 1; node > 0; node--) tree.top[node] = std::max(tree.top[2 * node], tree.top[2 * node + 1]);
    vector<int> answers;
    for (const Event& e : events) {
        if (e.kind == 3) {
            int found = tree.search(1, 1, size, e.l, e.v);
            answers.push_back(found <= n ? found : -1);
        } else {
            tree.change(1, 1, size, e.l, e.r, e.kind == 1 ? e.v : -e.v);
        }
        long long top_now = tree.top[1];  // viz: event
        (void)top_now;
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> tickets(n);
    for (int& t : tickets) cin >> t;
    vector<Event> events(q);
    for (Event& e : events) {
        cin >> e.kind >> e.l;
        if (e.kind == 3)
            cin >> e.v;
        else
            cin >> e.r >> e.v;
    }
    for (int answer : nextLoaded(tickets, events)) cout << answer << '\n';
    return 0;
}
