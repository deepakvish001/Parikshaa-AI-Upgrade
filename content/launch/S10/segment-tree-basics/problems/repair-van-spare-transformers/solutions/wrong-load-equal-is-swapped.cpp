#include <bits/stdc++.h>
using namespace std;

// events: {1, i, y, 0, 0} or {2, l, r, x, k}. Return {count, total} for every type 2.
vector<pair<int, long long>> vanVisits(const vector<int>& load, const vector<array<int, 5>>& events) {
    int n = load.size(), size = 1;
    while (size < n) size *= 2;
    vector<int> top(2 * size, -1);
    for (int i = 0; i < n; i++) top[size + i] = load[i];
    for (int v = size - 1; v > 0; v--) top[v] = max(top[2 * v], top[2 * v + 1]);
    auto put = [&](int i, int value) {
        int v = size + i;
        top[v] = value;
        for (v /= 2; v > 0; v /= 2) top[v] = max(top[2 * v], top[2 * v + 1]);
    };
    auto firstAbove = [&](int start, int x) {
        if (x > 0) x--;
        int v = size + start;
        while (top[v] <= x) {
            while (v % 2 == 1) v /= 2;
            if (v == 0) return n;
            v++;
        }
        while (v < size) {
            v *= 2;
            if (top[v] <= x) v++;
        }
        return v - size;
    };
    vector<pair<int, long long>> answers;
    for (const auto& e : events) {
        if (e[0] == 1) {
            put(e[1] - 1, e[2]);
            continue;
        }
        int r = e[2], x = e[3], k = e[4], count = 0;
        long long total = 0;
        for (int at = e[1] - 1; count < k && at < r; at++) {
            at = firstAbove(at, x);
            if (at >= r) break;
            count++;
            total += top[size + at];
            put(at, 0);  // viz: swap
        }
        answers.push_back({count, total});  // viz: trip
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> load(n);
    for (int& v : load) cin >> v;
    vector<array<int, 5>> events(q);
    for (auto& e : events) {
        e = {0, 0, 0, 0, 0};
        cin >> e[0];
        int more = e[0] == 1 ? 2 : 4;
        for (int j = 1; j <= more; j++) cin >> e[j];
    }
    for (auto& [count, total] : vanVisits(load, events)) cout << count << ' ' << total << '\n';
    return 0;
}
