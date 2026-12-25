#include <bits/stdc++.h>
using namespace std;

static int find_head(vector<int>& head, int x) {
    while (head[x] != x) {
        head[x] = head[head[x]];
        x = head[x];
    }
    return x;
}
long long minWaiting(int n, const vector<int>& t, const vector<int>& w, const vector<int>& p) {
    vector<long long> T(n + 1, 0), W(n + 1, 0);
    vector<int> head(n + 1);
    iota(head.begin(), head.end(), 0);
    priority_queue<tuple<double, int, long long>> heap;
    long long loss = 0;
    for (int i = 1; i <= n; i++) {
        T[i] = t[i - 1];
        W[i] = w[i - 1];
        loss += T[i] * W[i];
        heap.push({(double)W[i] / T[i], i, T[i]});
    }
    while (!heap.empty()) {
        auto [ratio, v, size] = heap.top();
        heap.pop();
        if (find_head(head, v) != v || T[v] != size) continue;
        int u = find_head(head, p[v - 1]);
        loss += T[u] * W[v];  // viz: glue
        head[v] = u;
        T[u] += T[v];
        W[u] += W[v];
        if (u) heap.push({(double)W[u] / T[u], u, T[u]});
    }
    return loss;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), w(n), p(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> w[i] >> p[i];
    cout << minWaiting(n, t, w, p) << '\n';
    return 0;
}
