#include <bits/stdc++.h>
using namespace std;

long long countRuns(int C, int K, const vector<int>& w) {
    int n = w.size();
    auto key = [&](int i) { return 2LL * w[i] <= C ? make_pair((long long)w[i], 0) : make_pair((long long)C - w[i], 1); };
    vector<int> order(n), place(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return key(a) < key(b); });
    for (int i = 0; i < n; i++) place[order[i]] = i;
    int size = 1;
    while (size < n) size *= 2;
    vector<int> opened(2 * size), closed(2 * size), matched(2 * size);
    auto put = [&](int i, int present) {
        int node = size + place[i];
        bool light = 2LL * w[i] <= C;
        opened[node] = light ? present : 0;
        closed[node] = light ? 0 : present;
        for (node >>= 1; node; node >>= 1) {
            int a = 2 * node, b = a + 1;
            int m = min(opened[a], closed[b]);
            opened[node] = opened[a] - m + opened[b];
            closed[node] = closed[a] + closed[b] - m;
            matched[node] = matched[a] + matched[b] + m;
        }
    };
    long long total = 0;
    int left = 0;
    for (int right = 0; right < n; right++) {
        put(right, 1);
        while (matched[1] + closed[1] + (opened[1] + 1) / 2 > K) put(left++, 0);
        total += right - left + 1;  // viz: count
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, C, K;
    cin >> n >> C >> K;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << countRuns(C, K, w) << '\n';
    return 0;
}
