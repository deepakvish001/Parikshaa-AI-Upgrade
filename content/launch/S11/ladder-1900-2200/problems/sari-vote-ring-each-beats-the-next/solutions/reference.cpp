#include <bits/stdc++.h>
using namespace std;

// beat[i][j] == '1' means sari i+1 beat sari j+1. Return the ring (1-based) or {}.
vector<int> winningRing(int n, const vector<string>& beat) {
    vector<int> ring = {0}, wins(n), lost(n);
    vector<char> inside(n, 0);
    inside[0] = 1;
    for (int v = 0; v < n; v++) {
        wins[v] = beat[v][0] == '1';
        lost[v] = beat[0][v] == '1';
    }
    auto add = [&](int v, int pos) {
        ring.insert(ring.begin() + pos, v);
        inside[v] = 1;
        for (int u = 0; u < n; u++) {
            if (beat[u][v] == '1') wins[u]++;
            else if (u != v) lost[u]++;
        }
    };
    while ((int)ring.size() < n) {
        int mixed = -1;
        for (int v = 0; v < n && mixed < 0; v++)
            if (!inside[v] && wins[v] && lost[v]) mixed = v;
        if (mixed >= 0) {
            int size = ring.size();
            for (int i = 0; i < size; i++) {
                if (beat[ring[i]][mixed] == '1' && beat[mixed][ring[(i + 1) % size]] == '1') {
                    add(mixed, i + 1);  // viz: one
                    break;
                }
            }
            continue;
        }
        int low = -1, high = -1;
        for (int b = 0; b < n && low < 0; b++) {
            if (inside[b] || !lost[b]) continue;
            for (int a = 0; a < n; a++)
                if (!inside[a] && wins[a] && beat[b][a] == '1') {
                    low = b;
                    high = a;
                    break;
                }
        }
        if (low < 0) return {};
        add(low, 1);  // viz: two
        add(high, 2);
    }
    for (int& v : ring) v++;
    return ring;
}

int main() {
    int n;
    cin >> n;
    vector<string> beat(n);
    for (auto& row : beat) cin >> row;
    vector<int> ring = winningRing(n, beat);
    if (ring.empty()) cout << -1;
    for (int v : ring) cout << v << ' ';
    cout << '\n';
    return 0;
}
