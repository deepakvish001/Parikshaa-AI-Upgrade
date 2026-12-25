#include <bits/stdc++.h>
using namespace std;

// cables: (a, b) with a < b <= 1000000. Return {cable, crossings, remaining pairs}.
array<long long, 3> worstCable(int n, const vector<pair<int, int>>& cables) {
    const int size = 1000000;
    vector<long long> cross(n, 0);
    auto side = [&](const vector<pair<int, int>>& ends) {
        vector<int> tree(size + 1, 0), order(n);
        iota(order.begin(), order.end(), 0);
        sort(order.begin(), order.end(), [&](int x, int y) { return ends[x].second > ends[y].second; });
        for (int start = 0, stop = 0; start < n; start = stop) {
            while (stop < n && ends[order[stop]].second == ends[order[start]].second) stop++;
            for (int k = start; k < stop; k++) {
                int i = order[k], inside = 0;
                for (int j = ends[i].second - 1; j; j &= j - 1) inside += tree[j];
                for (int j = ends[i].first; j; j &= j - 1) inside -= tree[j];
                cross[i] += inside;  // viz: count
            }
            for (int k = start; k < stop; k++)
                for (int j = ends[order[k]].first; j <= size; j += j & -j) tree[j]++;
        }
    };
    side(cables);
    vector<pair<int, int>> mirror;
    for (auto& c : cables) mirror.push_back({size + 1 - c.second, size + 1 - c.first});
    side(mirror);
    int best = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += cross[i];
        if (cross[i] > cross[best]) best = i;
    }
    return {best + 1, cross[best], total / 2 - cross[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> cables(n);
    for (auto& c : cables) cin >> c.first >> c.second;
    auto answer = worstCable(n, cables);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
