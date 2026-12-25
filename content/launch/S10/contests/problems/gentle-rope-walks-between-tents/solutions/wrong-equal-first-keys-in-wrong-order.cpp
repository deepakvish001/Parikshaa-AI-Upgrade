#include <bits/stdc++.h>
using namespace std;

// h[0..n-1] are the tent heights. Return the number of pairs that can be joined.
long long countRopes(int n, const vector<int>& h) {
    vector<pair<int, int>> tents(n);
    vector<int> order(n);
    for (int i = 0; i < n; i++) {
        tents[i] = {h[i] + i, i - h[i]};
        order[i] = i - h[i];
    }
    sort(tents.begin(), tents.end(), [](const pair<int, int>& a, const pair<int, int>& b) {
        return a.first != b.first ? a.first < b.first : a.second > b.second;
    });
    sort(order.begin(), order.end());
    order.erase(unique(order.begin(), order.end()), order.end());
    int width = order.size();
    vector<int> tree(width + 1, 0);
    long long pairs = 0;
    for (auto [high, low] : tents) {
        int r = lower_bound(order.begin(), order.end(), low) - order.begin() + 1;
        for (int x = r; x > 0; x &= x - 1) pairs += tree[x];  // viz: ask
        for (int x = r; x <= width; x += x & -x) tree[x]++;
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << countRopes(n, h) << '\n';
    return 0;
}
