#include <bits/stdc++.h>
using namespace std;

struct Offer { int l, r, v; };

struct Edge { int to, cap; long long cost; int rev; };

// Return {false, 0} when the limits cannot be met, else {true, largest total}.
pair<bool, long long> bestIncome(const vector<int>& lo, const vector<int>& hi, const vector<Offer>& offers) {
    int days = lo.size(), n = offers.size();
    for (int x : lo)
        if (x > n) return {false, 0};
    int source = days + 1, sink = days + 2, size = days + 3;
    vector<vector<Edge>> graph(size);
    auto add = [&](int a, int b, int cap, long long cost) {
        graph[a].push_back({b, cap, cost, (int)graph[b].size()});
        graph[b].push_back({a, 0, -cost, (int)graph[a].size() - 1});
    };
    vector<int> extra(days + 1, 0);
    extra[0] += n;
    extra[days] -= n;
    for (int d = 0; d < days; d++) {
        int top = std::min(hi[d], n);
        add(d, d + 1, top - lo[d], 0);
        extra[d] -= n - top;
        extra[d + 1] += n - top;
    }
    for (const Offer& o : offers) {
        add(o.l - 1, o.r, 1, -o.v);  // viz: offer
    }
    int need = 0;
    for (int x = 0; x <= days; x++) {
        if (extra[x] > 0) add(source, x, extra[x], 0), need += extra[x];
        else if (extra[x] < 0) add(x, sink, -extra[x], 0);
    }
    const long long INF = 1LL << 60;
    vector<long long> pot(size, INF);
    pot[source] = 0;
    for (int step = -1; step <= days; step++) {
        int x = step < 0 ? source : step;
        if (pot[x] == INF) continue;
        for (const Edge& e : graph[x])
            if (e.cap > 0) pot[e.to] = std::min(pot[e.to], pot[x] + e.cost);
    }
    for (long long& p : pot)
        if (p == INF) p = 0;
    long long total = 0;
    while (need > 0) {
        vector<long long> dist(size, INF);
        vector<int> done(size, 0), from(size, -1), via(size, -1);
        dist[source] = 0;
        while (true) {
            int x = -1;
            for (int y = 0; y < size; y++)
                if (!done[y] && dist[y] < INF && (x < 0 || dist[y] < dist[x])) x = y;
            if (x < 0) break;
            done[x] = 1;
            for (int i = 0; i < (int)graph[x].size(); i++) {
                const Edge& e = graph[x][i];
                long long far = dist[x] + e.cost + pot[x] - pot[e.to];
                if (e.cap > 0 && far < dist[e.to]) dist[e.to] = far, from[e.to] = x, via[e.to] = i;
            }
        }
        if (dist[sink] == INF) return {false, 0};
        for (int x = 0; x < size; x++)
            if (dist[x] < INF) pot[x] += dist[x];
        int send = need;
        for (int x = sink; x != source; x = from[x]) send = std::min(send, graph[from[x]][via[x]].cap);
        for (int x = sink; x != source; x = from[x]) {
            Edge& e = graph[from[x]][via[x]];
            e.cap -= send;
            graph[x][e.rev].cap += send;
        }
        need -= send;
        total += send * (pot[sink] - pot[source]);  // viz: push
    }
    return {true, -total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int days, n;
    cin >> days >> n;
    vector<int> lo(days), hi(days);
    for (int& x : lo) cin >> x;
    for (int& x : hi) cin >> x;
    vector<Offer> offers(n);
    for (Offer& o : offers) cin >> o.l >> o.r >> o.v;
    auto [ok, value] = bestIncome(lo, hi, offers);
    if (ok) cout << value << '\n';
    else cout << "IMPOSSIBLE\n";
    return 0;
}
