#include <bits/stdc++.h>
using namespace std;

// c[i] frames of colour i + 1. Return the colours in loop order, or an empty vector.
vector<int> hangFrames(const vector<int>& c, int k) {
    int m = c.size(), total = 0;
    for (int x : c) total += x;
    int changes = total - k;
    if (changes == 0) return m == 1 ? vector<int>(total, 1) : vector<int>();
    if (changes < max(2, m)) return {};
    int half = changes / 2;
    long long room = 0;
    for (int x : c) room += min(x, half);
    if (room < changes) return {};
    vector<int> blocks(m, 1), order(m);
    int spare = changes - m;
    for (int i = 0; i < m; i++) {
        int extra = min(spare, min(c[i], half) - 1);
        blocks[i] += extra;
        spare -= extra;
        order[i] = i;
    }
    stable_sort(order.begin(), order.end(), [&](int a, int b) { return blocks[a] > blocks[b]; });
    vector<int> ring(changes);
    int at = 0;
    for (int i : order)
        for (int t = 0; t < blocks[i]; t++) {
            ring[at] = i + 1;  // viz: place
            at += 2;
            if (at >= changes) at = 1;
        }
    vector<int> loop;
    vector<char> done(m, 0);
    for (int colour : ring) {
        int size = 1;
        if (!done[colour - 1]) {
            done[colour - 1] = 1;
            size = c[colour - 1] - blocks[colour - 1] + 1;
        }
        loop.insert(loop.end(), size, colour);
    }
    return loop;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k;
    cin >> m >> k;
    vector<int> c(m);
    for (int& x : c) cin >> x;
    vector<int> loop = hangFrames(c, k);
    if (loop.empty()) cout << -1;
    for (size_t i = 0; i < loop.size(); i++) cout << (i ? " " : "") << loop[i];
    cout << '\n';
    return 0;
}
