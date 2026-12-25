#include <bits/stdc++.h>
using namespace std;

// events[k] is {1, i, v} or {2, l, c}. Return the answer of every event of type 2.
vector<int> firstFullSlot(int n, const vector<int>& change, const vector<array<int, 3>>& events) {
    int size = 1;
    while (size < n) size *= 2;
    vector<long long> total(2 * size, 0), best(2 * size, 0);
    for (int i = 0; i < n; i++) total[size + i] = best[size + i] = change[i];
    auto pull = [&](int v) {
        total[v] = total[2 * v] + total[2 * v + 1];
        best[v] = max(best[2 * v], total[2 * v] + best[2 * v + 1]);
    };
    for (int v = size - 1; v > 0; v--) pull(v);
    vector<int> out;
    for (auto& e : events) {
        if (e[0] == 1) {
            int v = size + e[1] - 1;
            total[v] = best[v] = e[2];  // viz: fix
            for (v /= 2; v; v /= 2) pull(v);
            continue;
        }
        int node = 1, answer = -1;
        long long acc = 0, c = e[2];
        for (int v = size + e[1] - 1; v > 1; v /= 2) if (v & 1) c += total[v - 1];
        if (best[1] < c) { out.push_back(-1); continue; }
        while (node < size) {
            node *= 2;
            if (acc + best[node] < c) { acc += total[node]; node++; }
        }
        out.push_back(max(e[1], node - size + 1));
        continue;
        while (true) {
            while (node % 2 == 0) node /= 2;
            if (acc + best[node] >= c) {
                while (node < size) {
                    node *= 2;
                    if (acc + best[node] < c) {
                        acc += total[node];
                        node++;
                    }
                }
                answer = node - size + 1;  // viz: found
                break;
            }
            acc += total[node];  // viz: skip
            node++;
            if ((node & (node - 1)) == 0) break;
        }
        out.push_back(answer);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> change(n);
    for (int& x : change) cin >> x;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (int x : firstFullSlot(n, change, events)) cout << x << '\n';
    return 0;
}
