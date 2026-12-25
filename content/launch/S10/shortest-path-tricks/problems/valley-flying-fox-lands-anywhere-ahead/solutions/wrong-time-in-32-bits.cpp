#include <bits/stdc++.h>
using namespace std;

// walk, cost, low, high are 1-indexed. Return the times of stations 1..n.
vector<long long> arrivalTimes(int n, const vector<int>& walk, const vector<int>& cost, const vector<int>& low, const vector<int>& high) {
    vector<long long> arrive(n + 1, -1);
    vector<int> skip(n + 2);
    iota(skip.begin(), skip.end(), 0);
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<tuple<long long, int, int>>> heap;
    auto find_open = [&](int x) {
        while (skip[x] != x) {
            skip[x] = skip[skip[x]];
            x = skip[x];
        }
        return x;
    };
    auto settle = [&](int v, long long t) {
        arrive[v] = t;  // viz: settle
        skip[v] = v + 1;
        if (v < n && walk[v] >= 0 && arrive[v + 1] < 0) heap.push({t + walk[v], 0, v + 1});
        if (v > 1 && walk[v - 1] >= 0 && arrive[v - 1] < 0) heap.push({t + walk[v - 1], 0, v - 1});
        heap.push({(int)(t + cost[v]), 1, v});
    };
    heap.push({0, 0, 1});
    while (!heap.empty()) {
        auto [t, slide, x] = heap.top();
        heap.pop();
        if (slide) {
            for (int j = find_open(low[x]); j <= high[x]; j = find_open(j + 1)) settle(j, t);
        } else if (arrive[x] < 0) {
            settle(x, t);
        }
    }
    return vector<long long>(arrive.begin() + 1, arrive.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> walk(n + 1), cost(n + 1), low(n + 1), high(n + 1);
    for (int i = 1; i <= n; i++) cin >> walk[i] >> cost[i] >> low[i] >> high[i];
    vector<long long> times = arrivalTimes(n, walk, cost, low, high);
    for (int i = 0; i < n; i++) cout << times[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
