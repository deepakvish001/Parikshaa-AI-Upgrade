#include <algorithm>
#include <cstdio>
#include <functional>
#include <vector>

int main() {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    std::vector<int> parent(n + 1), len(n + 1), best(n + 1, 0), chains;
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &len[i]);
    for (int i = n; i >= 2; i--) {
        long long r = (long long)best[i] + len[i];
        int reach = (int)r;
        int p = parent[i];
        if (reach > best[p]) std::swap(reach, best[p]);
        if (reach) chains.push_back(reach);
    }
    chains.push_back(best[1]);
    std::sort(chains.begin(), chains.end(), std::greater<int>());
    int total = 0;  // too small for the sum
    for (int i = 0; i < k && i < (int)chains.size(); i++) total = (int)((unsigned)total + (unsigned)chains[i]);
    printf("%d\n", total);
}
