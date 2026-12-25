#include <bits/stdc++.h>
using namespace std;

int group_[40005], members[40005];

int findGroup(int a) {
    while (group_[a] != a) a = group_[a] = group_[group_[a]];
    return a;
}

// boats: {x, y}. Return {number of groups, size of the biggest}.
pair<int, int> radioGroups(int X, int Y, vector<pair<int, int>> boats) {
    sort(boats.begin(), boats.end());
    int n = boats.size();
    vector<int> ys;
    for (auto& p : boats) ys.push_back(p.second);
    sort(ys.begin(), ys.end());
    ys.erase(unique(ys.begin(), ys.end()), ys.end());
    int size = 1;
    while (size < (int)ys.size()) size *= 2;
    vector<int> tree(2 * size, -1);
    for (int i = 0; i < n; i++) group_[i] = i, members[i] = 1;
    int groups = n, biggest = 1;
    for (int i = 0; i < n; i++) {
        auto [x, y] = boats[i];
        int mid = lower_bound(ys.begin(), ys.end(), y) - ys.begin();
        int above = upper_bound(ys.begin(), ys.end(), (long long)y + Y) - ys.begin();
        int below = lower_bound(ys.begin(), ys.end(), (long long)y - Y) - ys.begin();
        int range[2][2] = {{mid, above}, {below, mid + 1}};
        for (auto& r : range) {
            int best = -1;
            for (int lo = r[0] + size, hi = r[1] + size; lo < hi; lo >>= 1, hi >>= 1) {
                if (lo & 1) best = max(best, tree[lo++]);
                if (hi & 1) best = max(best, tree[--hi]);
            }
            if (best >= 0 && x - boats[best].first <= X) {
                int a = findGroup(i), b = findGroup(best);
                if (a != b) {
                    group_[a] = b;
                    members[b] += members[a];
                    biggest = max(biggest, members[b]);
                    groups--;
                }
            }
        }
        for (int node = size + mid; node; node >>= 1) tree[node] = i;  // viz: put
    }
    return {groups, biggest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, X, Y;
    cin >> n >> X >> Y;
    vector<pair<int, int>> boats(n);
    for (auto& [x, y] : boats) cin >> x >> y;
    auto [groups, biggest] = radioGroups(X, Y, boats);
    cout << groups << ' ' << biggest << '\n';
    return 0;
}
