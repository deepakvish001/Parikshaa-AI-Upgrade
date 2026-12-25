#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    scanf("%d", &n);
    vector<int> up(n + 1, 0), coal(n + 1), dust(n + 1);
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &coal[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &dust[i]);
    vector<vector<long long>> best(n + 1);
    for (int v = n; v >= 1; v--) {
        vector<long long>& here = best[v];
        if (here.empty()) here.push_back(0);
        long long skip = here.size() > 1 ? here[1] : 0;
        long long far = dust[v] + 1 < (int)here.size() ? here[dust[v] + 1] : 0;
        here[0] = max(coal[v] + far, skip);
        if (v == 1) break;
        vector<long long>& to = best[up[v]];
        if (to.size() < here.size() + 1) to.resize(here.size() + 1, 0);
        for (size_t d = 0; d < here.size(); d++) to[d + 1] += here[d];
        vector<long long>().swap(here);
    }
    printf("%lld\n", best[1][0]);
}
