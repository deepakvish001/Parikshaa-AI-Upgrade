#include <bits/stdc++.h>
using namespace std;

struct Road {
    int u, v, w;
};

struct Answer {
    int kitchen;
    long long stranded, extra;
};

// customers[0] belongs to junction 1.
Answer worstClosure(int n, const vector<int>& customers, const vector<int>& kitchens, const vector<Road>& roads) {
    vector<vector<pair<int, int>>> out(n + 1);
    for (const Road& r : roads) out[r.u].push_back({r.v, r.w});
    vector<long long> t1(n + 1, 0), t2(n + 1, 0);
    vector<int> s1(n + 1, 0), s2(n + 1, 0);
    typedef tuple<long long, int, int> Item;
    priority_queue<Item, vector<Item>, greater<Item>> heap;
    for (int x : kitchens) heap.push({0, x, x});
    while (!heap.empty()) {
        auto [time, v, source] = heap.top();
        heap.pop();
        if (!s1[v]) {
            s1[v] = source;
            t1[v] = time;
        } else if (!s2[v] && s1[v] != source) {
            s2[v] = source;
            t2[v] = time;
        } else {
            continue;
        }
        for (auto [u, w] : out[v])
            if (!s2[u]) heap.push({time + w, u, source});  // viz: push
    }
    vector<long long> stranded(n + 1, 0), extra(n + 1, 0);
    for (int v = 1; v <= n; v++) {
        if (!s1[v]) continue;
        long long people = customers[v - 1];
        if (!s2[v]) stranded[s1[v]] += people;  // viz: loss
        else extra[s1[v]] += people * (t2[v] - t1[v]);  // viz: loss2
    }
    int best = 0;
    for (int x : kitchens) {
        if (!best || stranded[x] > stranded[best] ||
            (stranded[x] == stranded[best] && (extra[x] > extra[best] || (extra[x] == extra[best] && x < best))))
            best = x;
    }
    return {best, stranded[best], extra[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> customers(n), kitchens(k);
    for (int& x : customers) cin >> x;
    for (int& x : kitchens) cin >> x;
    vector<Road> roads(m);
    for (Road& r : roads) cin >> r.u >> r.v >> r.w;
    Answer a = worstClosure(n, customers, kitchens, roads);
    cout << a.kitchen << ' ' << a.stranded << ' ' << a.extra << '\n';
    return 0;
}
