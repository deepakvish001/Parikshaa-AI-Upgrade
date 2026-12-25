#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> up;
vector<pair<int, int>> ans;

pair<int, int> one(int k) {
    vector<int> have(n + 1, 1);
    int teams = 0;
    for (int v = n; v > 1; v--) {
        if (have[v] >= k) teams++;
        else have[up[v]] += have[v];
    }
    return {teams, have[1]};
}

void fillRange(int lo, int hi) {
    if (hi - lo < 2) return;
    if (ans[lo].first == ans[hi].first) {
        for (int k = lo + 1; k < hi; k++) ans[k] = ans[hi];
        return;
    }
    int mid = (lo + hi) / 2;
    ans[mid] = one(mid);
    fillRange(lo, mid);
    fillRange(mid, hi);
}

int main() {
    scanf("%d", &n);
    up.assign(n + 1, 0);
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    ans.resize(n + 1);
    ans[1] = one(1);
    ans[n] = one(n);
    fillRange(1, n);
    for (int k = 1; k <= n; k++) printf("%d %d\n", ans[k].first, ans[k].second);
}
