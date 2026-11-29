#include <bits/stdc++.h>
using namespace std;

// Bug: reports the first 2 pairs with the same sum, even when they share an index. With a, b, b
// the pairs (a, b) and (a, b') have the same sum but use the same entry a twice.
int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<long long> a(n);
    for (auto& x : a)
        if (scanf("%lld", &x) != 1) return 0;
    unordered_map<long long, int> first;
    for (int j = 0; j < n; j++)
        for (int i = 0; i < j; i++) {
            long long s = a[i] + a[j];
            auto it = first.find(s);
            if (it == first.end()) {
                first[s] = i * n + j;
                continue;
            }
            printf("YES\n%d %d %d %d\n", it->second / n + 1, it->second % n + 1, i + 1, j + 1);
            return 0;
        }
    printf("NO\n");
    return 0;
}
