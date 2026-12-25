#include <bits/stdc++.h>
using namespace std;

// events: {type, a, b}. Return the answers of type 2.
vector<int> darkDays(const vector<int>& change, const vector<array<int, 3>>& events) {
    int n = change.size(), size = 1;
    while (size < n) size *= 2;
    vector<long long> total(2 * size, 0), low(2 * size, 0);
    for (int i = 0; i < n; i++) total[size + i] = low[size + i] = change[i];
    auto pull = [&](int v) {
        int a = 2 * v, b = a + 1;
        total[v] = total[a] + total[b];
        low[v] = min(low[a], total[a] + low[b]);
    };
    for (int v = size - 1; v > 0; v--) pull(v);
    vector<int> answers;
    for (const auto& e : events) {
        if (e[0] == 1) {
            int v = size + e[1] - 1;
            total[v] = low[v] = e[2];
            for (v /= 2; v > 0; v /= 2) pull(v);  // viz: pull
            continue;
        }
        long long charge = e[2];
        int v = size + e[1] - 1, found = -1;
        while (true) {
            if (charge + low[v] <= 0) {
                while (v < size) {
                    v *= 2;
                    if (charge + low[v] > 0) {
                        charge += total[v];
                        v++;
                    }
                }
                found = v - size + 1;
                break;
            }
            charge += total[v];  // viz: skip
            while (v % 2 == 1) v /= 2;
            if (v == 0) break;
            v++;
        }
        answers.push_back(found);  // viz: tell
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> change(n);
    for (int& v : change) cin >> v;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (int a : darkDays(change, events)) cout << a << '\n';
    return 0;
}
