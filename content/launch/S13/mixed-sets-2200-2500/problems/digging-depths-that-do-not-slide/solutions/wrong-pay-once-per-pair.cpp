#include <bits/stdc++.h>
using namespace std;

struct Network {
    vector<vector<int>> out;
    vector<int> to, level, turn;
    vector<long long> room;

    explicit Network(int n) : out(n), level(n), turn(n) {}

    void link(int u, int v, long long size) {
        out[u].push_back(to.size());
        to.push_back(v);
        room.push_back(size);
        out[v].push_back(to.size());
        to.push_back(u);
        room.push_back(0);
    }

    long long push(int u, int sink, long long limit) {
        if (u == sink) return limit;
        long long sent = 0;
        for (; turn[u] < (int)out[u].size(); turn[u]++) {
            int e = out[u][turn[u]], v = to[e];
            if (room[e] == 0 || level[v] != level[u] + 1) continue;
            long long got = push(v, sink, min(limit - sent, room[e]));
            room[e] -= got;
            room[e ^ 1] += got;
            sent += got;
            if (sent == limit) return sent;
        }
        return sent;
    }

    long long flow(int source, int sink) {
        long long total = 0;
        while (true) {
            fill(level.begin(), level.end(), -1);
            fill(turn.begin(), turn.end(), 0);
            level[source] = 0;
            vector<int> queue = {source};
            for (size_t h = 0; h < queue.size(); h++) {
                for (int e : out[queue[h]]) {
                    if (room[e] && level[to[e]] < 0) {
                        level[to[e]] = level[queue[h]] + 1;
                        queue.push_back(to[e]);
                    }
                }
            }
            if (level[sink] < 0) return total;
            total += push(source, sink, (long long)1e15);
        }
    }
};

// gain[i][d] for square i = row * C + column and depth d = 0..K, with gain[i][0] = 0.
long long bestDig(int R, int C, int K, int T, long long P, const vector<vector<long long>>& gain) {
    int source = R * C * K, sink = source + 1;
    Network net(source + 2);
    long long total = 0;
    for (int i = 0; i < R * C; i++) {
        bool dark = (i / C + i % C) % 2 == 0;
        long long top = *max_element(gain[i].begin(), gain[i].end());
        total += top;  // viz: chain
        for (int d = 0; d <= K; d++) {
            // the node i * K + x - 1 says "depth is at least x", for x = 1..K
            int low = i * K + d - 1;
            if (dark) net.link(d == 0 ? source : low, d == K ? sink : low + 1, top - gain[i][d]);
            else net.link(d == K ? source : low + 1, d == 0 ? sink : low, top - gain[i][d]);
        }
        if (!dark) continue;
        const int side[4][2] = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
        for (auto& s : side) {
            int row = i / C + s[0], column = i % C + s[1], j = row * C + column;
            if (row < 0 || row >= R || column < 0 || column >= C) continue;
            for (int x = T + 1 - K; x <= T + 1 - K; x++) {
                int y = T + 1 - x;  // one unit is paid when depth i >= x and depth j >= y
                net.link(x <= 0 ? source : i * K + x - 1, y <= 0 ? sink : j * K + y - 1, P);
            }
        }
    }
    return total - net.flow(source, sink);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C, K, T;
    long long P;
    cin >> R >> C >> K >> T >> P;
    vector<vector<long long>> gain(R * C, vector<long long>(K + 1, 0));
    for (auto& g : gain) {
        for (int d = 1; d <= K; d++) cin >> g[d];
    }
    cout << bestDig(R, C, K, T, P, gain) << '\n';
    return 0;
}
