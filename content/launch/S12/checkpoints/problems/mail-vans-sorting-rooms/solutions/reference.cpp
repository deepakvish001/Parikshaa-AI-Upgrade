#include <bits/stdc++.h>
using namespace std;

struct Room { long long s, o, c; };
struct Van { long long f, p, r; vector<int> route; vector<long long> drive; };

// Offices are counted from 0. Return the minute or -1.
long long earliestArrival(int n, int start, int goal, long long begin, const vector<Room>& rooms, const vector<Van>& vans) {
    auto finish = [&](int v, long long t) {
        long long s = rooms[v].s, o = rooms[v].o, width = rooms[v].c - o;
        if (s == 0) return t;
        long long target = t / 1440 * width + min(max(t % 1440 - o, 0LL), width) + s;
        long long days = (target - 1) / width;
        return days * 1440 + o + target - days * width;
    };
    struct Board { int e; long long first, p, r; };
    vector<int> stops;
    vector<long long> legs;
    vector<vector<Board>> boards(n);
    for (const Van& van : vans) {
        long long offset = 0;
        for (size_t x = 0; x < van.route.size(); x++) {
            bool last = x + 1 == van.route.size();
            if (!last) {
                boards[van.route[x]].push_back({(int)stops.size(), van.f + offset, van.p, van.r});
                offset += van.drive[x];
            }
            stops.push_back(van.route[x]);
            legs.push_back(last ? 0 : van.drive[x]);
        }
    }
    vector<long long> dist(n + stops.size(), -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    auto relax = [&](int node, long long t) {
        if (dist[node] < 0 || t < dist[node]) {
            dist[node] = t;
            heap.push({t, node});
        }
    };
    relax(start, begin);
    while (!heap.empty()) {
        auto [t, node] = heap.top();
        heap.pop();  // viz: pop
        if (t != dist[node]) continue;
        if (node == goal) return t;
        if (node < n) {
            long long ready = finish(node, t);
            for (const Board& b : boards[node]) {
                long long j = ready > b.first ? (ready - b.first + b.p - 1) / b.p : 0;
                if (j < b.r) relax(n + b.e + 1, b.first + j * b.p + legs[b.e]);
            }
        } else {
            int e = node - n;
            relax(stops[e], t);
            if (legs[e]) relax(node + 1, t + legs[e]);
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, start, goal;
    long long begin;
    cin >> n >> m >> start >> goal >> begin;
    vector<Room> rooms(n);
    for (auto& room : rooms) cin >> room.s >> room.o >> room.c;
    vector<Van> vans(m);
    for (auto& van : vans) {
        int k;
        cin >> k >> van.f >> van.p >> van.r;
        van.route.resize(k);
        van.drive.resize(k - 1);
        for (int& v : van.route) {
            cin >> v;
            v--;
        }
        for (long long& d : van.drive) cin >> d;
    }
    cout << earliestArrival(n, start - 1, goal - 1, begin, rooms, vans) << '\n';
    return 0;
}
