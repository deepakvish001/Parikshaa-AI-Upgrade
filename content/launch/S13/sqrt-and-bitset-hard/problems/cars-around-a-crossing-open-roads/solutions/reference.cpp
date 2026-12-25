#include <bits/stdc++.h>
using namespace std;

const int LIMIT = 400;

struct City {
    vector<vector<int>> near, hubs, ways;
    vector<int> code;
    int busy = 0;
    vector<int>& line(int v) {
        if (ways[v].empty()) ways[v].assign(busy, 0);
        return ways[v];
    }
    // the road between a and the quiet crossing b counts now (+1) or no more (-1)
    void meet(int a, int b, int sign) {
        if (hubs[b].empty()) return;
        vector<int>& mine = line(a);
        for (int w : hubs[b]) mine[code[w]] += sign;
        if (code[a] < 0) return;
        for (int v : near[b]) {
            if (v != a) line(v)[code[a]] += sign;
        }
    }
};

// roads[i] is road i (index 0 is not used); an event is {1, v, x}, {2, u, 0} or {3, i, 0}.
vector<long long> carsAround(int n, const vector<pair<int, int>>& roads, const vector<array<int, 3>>& events) {
    City city;
    auto& near = city.near;
    auto& hubs = city.hubs;
    auto& ways = city.ways;
    auto& code = city.code;
    near.resize(n + 1);
    hubs.resize(n + 1);
    ways.resize(n + 1);
    code.assign(n + 1, -1);
    for (size_t i = 1; i < roads.size(); i++) {
        near[roads[i].first].push_back(roads[i].second);
        near[roads[i].second].push_back(roads[i].first);
    }
    for (int v = 1; v <= n; v++) {
        if ((int)near[v].size() > LIMIT) code[v] = city.busy++;
    }
    for (int v = 1; v <= n; v++) {
        for (int w : near[v]) {
            if (code[w] >= 0) hubs[v].push_back(w);
        }
    }
    for (int b = 1; b <= n; b++) {
        if (code[b] >= 0 || hubs[b].empty()) continue;
        for (int v : near[b]) {
            vector<int>& mine = city.line(v);
            for (int w : hubs[b]) mine[code[w]]++;
        }
    }
    int busy = city.busy;
    vector<long long> cars(n + 1, 0), sent(busy, 0), held(busy, 0), answers;
    vector<char> isOpen(roads.size(), 1);
    auto drop = [](vector<int>& list, int x) { list.erase(find(list.begin(), list.end(), x)); };
    for (auto [what, v, x] : events) {
        if (what == 1) {
            if (code[v] >= 0) sent[code[v]] += x;
            else if (!ways[v].empty()) {
                for (int h = 0; h < busy; h++) held[h] += (long long)x * ways[v][h];
            }
            for (int w : code[v] < 0 ? near[v] : hubs[v]) {
                cars[w] += x;  // viz: send
            }
            continue;
        }
        if (what == 2) {
            long long total = code[v] >= 0 ? held[code[v]] : 0;
            if (!ways[v].empty()) {
                for (int h = 0; h < busy; h++) total += sent[h] * ways[v][h];
            }
            for (int w : code[v] < 0 ? near[v] : hubs[v]) {
                total += cars[w];  // viz: ask
            }
            answers.push_back(total);
            continue;
        }
        pair<int, int> both[2] = {roads[v], {roads[v].second, roads[v].first}};
        if (isOpen[v]) {
            for (auto [a, b] : both) {
                if (code[b] >= 0) continue;
                city.meet(a, b, -1);
                if (code[a] < 0) continue;
                long long late = sent[code[a]];
                for (int w : hubs[b]) held[code[w]] += late;
                cars[b] += late;
                held[code[a]] -= cars[b];
            }
            for (auto [a, b] : both) {
                if (code[a] < 0) drop(near[a], b);
                if (code[b] >= 0) drop(hubs[a], b);
            }
        } else {
            for (auto [a, b] : both) {
                if (code[a] < 0) near[a].push_back(b);
                if (code[b] >= 0) hubs[a].push_back(b);
            }
            for (auto [a, b] : both) {
                if (code[b] >= 0) continue;
                city.meet(a, b, 1);
                if (code[a] < 0) continue;
                long long late = sent[code[a]];
                held[code[a]] += cars[b];
                for (int w : hubs[b]) held[code[w]] -= late;
                cars[b] -= late;
            }
        }
        isOpen[v] ^= 1;
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> roads(m + 1);
    for (int i = 1; i <= m; i++) cin >> roads[i].first >> roads[i].second;
    vector<array<int, 3>> events(q);
    for (auto& e : events) {
        cin >> e[0] >> e[1];
        e[2] = 0;
        if (e[0] == 1) cin >> e[2];
    }
    for (long long total : carsAround(n, roads, events)) cout << total << '\n';
    return 0;
}
