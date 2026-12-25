#include <bits/stdc++.h>
using namespace std;

// left[u], right[u] are the offices below u (0 = none). Return {office, depth}.
pair<int, int> lowestOffice(int n, const vector<int>& left, const vector<int>& right) {
    vector<int> order = {1};
    for (size_t i = 0; i < order.size(); i++) {
        int u = order[i];
        if (left[u]) order.push_back(left[u]);
        if (right[u]) order.push_back(right[u]);
    }
    vector<int> height(n + 1, 0), chosen(n + 1, 0);
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        int u = order[i], a = left[u], b = right[u];
        if (height[a] > height[b]) chosen[u] = chosen[a];
        else if (height[b] > height[a]) chosen[u] = chosen[b];
        else chosen[u] = u;
        height[u] = 1 + (height[a] > height[b] ? height[a] : height[b]);  // viz: up
    }
    return {chosen[1], height[1] - 1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    auto [office, depth] = lowestOffice(n, left, right);
    cout << office << ' ' << depth << '\n';
    return 0;
}
