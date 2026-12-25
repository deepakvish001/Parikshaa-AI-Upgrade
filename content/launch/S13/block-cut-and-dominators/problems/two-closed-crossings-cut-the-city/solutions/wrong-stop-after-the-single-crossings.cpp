#include <bits/stdc++.h>
using namespace std;

// crossing v is split: enter 2v, leave 2v + 1; arc e and its back arc e ^ 1
struct Network {
    static const int many = 9;
    int start, goal;
    vector<vector<int>> near;
    vector<int> to, room, used;

    explicit Network(int n) : start(2), goal(2 * n + 1), near(2 * n + 2) {
        for (int v = 1; v <= n; v++) arc(2 * v, 2 * v + 1, v == 1 || v == n ? many : 1);  // arc number 2v - 2
    }

    void arc(int a, int b, int c) {
        near[a].push_back((int)to.size());
        to.push_back(b);
        room.push_back(c);
        near[b].push_back((int)to.size());
        to.push_back(a);
        room.push_back(0);
    }

    bool addRoute() {
        vector<int> came(near.size(), -1), todo = {start};
        came[start] = 0;
        for (int i = 0; i < (int)todo.size(); i++)
            for (int e : near[todo[i]])
                if (room[e] && came[to[e]] < 0) {
                    came[to[e]] = e;
                    todo.push_back(to[e]);
                }
        if (came[goal] < 0) return false;
        for (int a = goal; a != start; a = to[came[a] ^ 1]) {
            room[came[a]]--;
            room[came[a] ^ 1]++;
        }
        return true;
    }

    // one route of the flow, without the depot, the airport and unbreakable crossings
    vector<int> followRoute() {
        vector<int> line;
        for (int a = start; a != goal;) {
            int e = -1;
            for (int x : near[a])
                if (x % 2 == 0 && used[x + 1]) {
                    e = x;
                    break;
                }
            used[e + 1]--;
            if (a % 2 == 0 && room[e] == 0) line.push_back(a / 2);
            a = to[e];
        }
        return line;
    }

    // adds to fresh everything new that can be reached from a in the network that is left
    void spread(int a, vector<char>& seen, vector<int>& fresh) const {
        if (seen[a]) return;
        seen[a] = 1;
        int i = (int)fresh.size();
        fresh.push_back(a);
        for (; i < (int)fresh.size(); i++)
            for (int e : near[fresh[i]])
                if (room[e] && !seen[to[e]]) {
                    seen[to[e]] = 1;
                    fresh.push_back(to[e]);
                }
    }
};

// roads holds pairs (u, v). Return the number of pairs.
long long closingPairs(int n, const vector<pair<int, int>>& roads) {
    Network net(n);
    for (auto [u, v] : roads) net.arc(2 * u + 1, 2 * v, Network::many);
    net.addRoute();
    net.used = net.room;
    vector<char> seen(2 * n + 2, 0);
    vector<int> fresh;
    net.spread(net.start, seen, fresh);
    long long alone = 0;
    for (int v : net.followRoute()) {
        if (seen[2 * v + 1]) continue;
        alone++;  // nothing goes around v
        net.room[2 * v - 2] = Network::many;
        net.spread(2 * v + 1, seen, fresh);
    }
    long long total = alone * (n - 2 - alone) + alone * (alone - 1) / 2;
    net.addRoute();
    if (net.addRoute() || alone > 0) return total;
    net.used = net.room;
    vector<vector<int>> lines = {net.followRoute(), net.followRoute()};
    vector<int> side(n + 1, -1), place(n + 1, 0);
    for (int s = 0; s < 2; s++)
        for (int i = 0; i < (int)lines[s].size(); i++) {
            side[lines[s][i]] = s;
            place[lines[s][i]] = i + 1;
        }
    vector<vector<array<int, 2>>> limits(2);
    for (int k = 0; k < 2; k++) {
        fill(seen.begin(), seen.end(), 0);
        fresh.clear();
        net.spread(net.start, seen, fresh);
        array<int, 2> deep = {0, 0};
        for (int v : lines[k]) {
            net.spread(2 * v, seen, fresh);
            for (int a : fresh) {
                if (a == net.goal) deep = {n, n};
                else if (a % 2 == 0 && side[a / 2] >= 0) deep[side[a / 2]] = max(deep[side[a / 2]], place[a / 2]);
            }
            fresh.clear();
            limits[k].push_back(deep);  // viz: reach
        }
    }
    int p = (int)limits[0].size(), q = (int)limits[1].size(), high = 0;
    vector<int> good(q + 1, 0);  // good[j]: how many of the first j places of Q can be cut
    for (int j = 1; j <= q; j++) good[j] = good[j - 1] + (limits[1][j - 1][1] <= j);
    for (int i = 1; i <= p; i++) {
        while (high < q && limits[1][high][0] <= i) high++;
        int low = max(limits[0][i - 1][1], 1);  // viz: pick
        if (limits[0][i - 1][0] <= i && low <= high) total += good[high] - good[low - 1];
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> roads(m);
    for (auto& [u, v] : roads) cin >> u >> v;
    cout << closingPairs(n, roads) << '\n';
    return 0;
}
