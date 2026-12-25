#include <bits/stdc++.h>
using namespace std;

struct Node {
    int high, second, ties, wait;
    long long letters;
};
vector<Node> t;

void pull(int v) {
    Node a = t[2 * v], b = t[2 * v + 1];
    long long letters = a.letters + b.letters;
    if (a.high < b.high) swap(a, b);
    if (a.high == b.high) t[v] = {a.high, max(a.second, b.second), a.ties + b.ties, 0, letters};
    else t[v] = {a.high, max(a.second, b.high), a.ties, 0, letters};
}

void capNode(int v, int c, int k) {
    t[v].high = c;
    t[v].letters += (long long)k * t[v].ties;
    t[v].wait += k;
}

void pushDown(int v) {
    int old = max(t[2 * v].high, t[2 * v + 1].high);
    for (int child = 2 * v; child <= 2 * v + 1; child++)
        if (t[child].high == old) capNode(child, t[v].high, t[v].wait);
    t[v].wait = 0;
}

void build(int v, int lo, int hi, const vector<int>& fines) {
    if (lo == hi) {
        t[v] = {fines[lo - 1], -1, 1, 0, 0};
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, fines);
    build(2 * v + 1, mid + 1, hi, fines);
    pull(v);
}

void amnesty(int v, int lo, int hi, int l, int r, int c) {
    if (r < lo || hi < l || t[v].high <= c) return;
    if (l <= lo && hi <= r && t[v].second < c) {
        capNode(v, c, 1);  // viz: cap
        return;
    }
    pushDown(v);
    int mid = (lo + hi) / 2;
    amnesty(2 * v, lo, mid, l, r, c);
    amnesty(2 * v + 1, mid + 1, hi, l, r, c);
    pull(v);
}

void renew(int v, int lo, int hi, int i, int f) {
    if (lo == hi) {
        t[v].high = f;  // viz: renew
        return;
    }
    pushDown(v);
    int mid = (lo + hi) / 2;
    if (i <= mid) renew(2 * v, lo, mid, i, f);
    else renew(2 * v + 1, mid + 1, hi, i, f);
    pull(v);
}

long long total(int v, int lo, int hi, int l, int r) {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) return t[v].letters;
    pushDown(v);
    int mid = (lo + hi) / 2;
    return total(2 * v, lo, mid, l, r) + total(2 * v + 1, mid + 1, hi, l, r);
}

// events[j] is {1, l, r, c}, {2, i, f, 0} or {3, l, r, 0}. Return the answers of the events of type 3.
vector<long long> letterCounts(const vector<int>& fines, const vector<array<int, 4>>& events) {
    int n = fines.size();
    t.assign(4 * n, {0, -1, 1, 0, 0});
    build(1, 1, n, fines);
    vector<long long> out;
    for (auto& e : events) {
        if (e[0] == 1) amnesty(1, 1, n, e[1], e[2], e[3]);
        else if (e[0] == 2) renew(1, 1, n, e[1], e[2]);
        else out.push_back(total(1, 1, n, e[1], e[2]));  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> fines(n);
    for (int& x : fines) cin >> x;
    vector<array<int, 4>> events(q);
    for (auto& e : events) {
        cin >> e[0] >> e[1] >> e[2];
        e[3] = 0;
        if (e[0] == 1) cin >> e[3];
    }
    for (long long x : letterCounts(fines, events)) cout << x << '\n';
    return 0;
}
