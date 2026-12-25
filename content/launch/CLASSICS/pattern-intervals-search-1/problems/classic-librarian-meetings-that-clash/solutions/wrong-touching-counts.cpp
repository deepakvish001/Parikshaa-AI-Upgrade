#include <bits/stdc++.h>
using namespace std;

// start[i], end[i] belong to meeting i + 1. Return {first, second}, or {0, 0}.
pair<int, int> firstClash(const vector<int>& start, const vector<int>& end) {
    vector<int> order(start.size());
    for (size_t i = 0; i < order.size(); i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) {
        if (start[a] != start[b]) return start[a] < start[b];
        if (end[a] != end[b]) return end[a] < end[b];
        return a < b;
    });
    for (size_t k = 1; k < order.size(); k++) {
        int prev = order[k - 1], cur = order[k];
        if (start[cur] <= end[prev]) return {prev + 1, cur + 1};  // viz: look
    }
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> start(n), end(n);
    for (int i = 0; i < n; i++) cin >> start[i] >> end[i];
    auto [a, b] = firstClash(start, end);
    cout << a << ' ' << b << '\n';
    return 0;
}
