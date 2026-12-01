#include <bits/stdc++.h>
using namespace std;

// Correct answers, too slow: 4 nested loops over i < j and k < l. When no answer exists it checks
// about (n^2 / 2)^2 / 2 pairs of pairs, around 10^11 for n = 1000.
int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<long long> a(n);
    for (auto& x : a)
        if (scanf("%lld", &x) != 1) return 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            for (int k = i + 1; k < n; k++)
                for (int l = k + 1; l < n; l++)
                    if (k != j && l != j && a[i] + a[j] == a[k] + a[l]) {
                        printf("YES\n%d %d %d %d\n", i + 1, j + 1, k + 1, l + 1);
                        return 0;
                    }
    printf("NO\n");
    return 0;
}
