#include <bits/stdc++.h>
using namespace std;

int fewestSteps(const vector<string>& mall) {
    int R = mall.size(), C = mall[0].size();
    string flat;
    for (const string& row : mall) flat += row;
    vector<int> dist(R * C * 256, -1), queue;
    int start = flat.find('S') * 256;
    dist[start] = 0;
    queue.push_back(start);
    const int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1};
    for (size_t head = 0; head < queue.size(); head++) {
        int state = queue[head], cell = state / 256, mask = state % 16, ever = state / 16 % 16;
        if (flat[cell] == 'E') return dist[state];
        for (int d = 0; d < 4; d++) {
            int y = cell / C + dr[d], x = cell % C + dc[d];
            if (y < 0 || y >= R || x < 0 || x >= C) continue;
            char ch = flat[y * C + x];
            if (ch == '#' || (ch >= 'A' && ch <= 'D' && !(ever >> (ch - 'A') & 1))) continue;
            int after = mask;
            if (ch >= 'a' && ch <= 'd') after ^= 1 << (ch - 'a');
            int seen = ever;
            if (ch >= 'a' && ch <= 'd') seen |= 1 << (ch - 'a');
            int nxt = (y * C + x) * 256 + seen * 16 + after;
            if (dist[nxt] < 0) {
                dist[nxt] = dist[state] + 1;  // viz: push
                queue.push_back(nxt);
            }
        }
    }
    return -1;
}

int main() {
    int R, C;
    cin >> R >> C;
    vector<string> mall(R);
    for (auto& row : mall) cin >> row;
    cout << fewestSteps(mall) << '\n';
    return 0;
}
