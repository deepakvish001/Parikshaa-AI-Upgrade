#include <bits/stdc++.h>
using namespace std;

// Return the picked bins (1..k) in order, or {-1}.
vector<int> refillMoves(int k, const vector<int>& a, const vector<int>& b) {
    long long difference = 0;
    int low = 0;
    for (int i = 0; i < k; i++) {
        difference += a[i] - b[i];
        low = max(low, a[i] - b[i]);
    }
    if (difference > 1000000000) return {-1};
    int rest = ((a[0] - b[0]) % k + k) % k;
    for (int i = 0; i < k; i++)
        if (((a[i] - b[i]) % k + k) % k != rest) return {-1};
    int m = low + ((rest - low) % k + k) % k;
    vector<vector<int>> due(m + 1);
    for (int i = 0; i < k; i++) {
        int picks = (b[i] - a[i] + m) / k;
        for (int t = 0; t < picks; t++) due[min(m, a[i] + k * t + 1)].push_back(i + 1);  // viz: deadline
    }
    vector<int> order;
    for (int step = 1; step <= m; step++) {
        for (int bin : due[step]) order.push_back(bin);  // viz: serve
        if ((int)order.size() > step) return {-1};
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<int> a(k), b(k);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    vector<int> order = refillMoves(k, a, b);
    if (order.size() == 1 && order[0] == -1) {
        cout << -1 << '\n';
        return 0;
    }
    cout << order.size() << '\n';
    for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
    if (!order.empty()) cout << '\n';
    return 0;
}
