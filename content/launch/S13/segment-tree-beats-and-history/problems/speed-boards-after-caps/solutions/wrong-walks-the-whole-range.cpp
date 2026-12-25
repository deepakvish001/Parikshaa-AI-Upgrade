#include <bits/stdc++.h>
using namespace std;

int main() {
    int k, g, q;
    scanf("%d %d %d", &k, &g, &q);
    int n = k * g;
    vector<long long> limit(n);
    for (int i = 0; i < n; i++) {
        if (i % g == 0) scanf("%lld", &limit[i]);
        else limit[i] = limit[i - 1];
    }
    while (q--) {
        int kind, l, r;
        scanf("%d %d %d", &kind, &l, &r);
        l--;
        long long* s = limit.data();
        if (kind == 3) {
            int boards = 1;
            for (int i = l + 1; i < r; i++) boards += s[i] != s[i - 1];
            printf("%d\n", boards);
            continue;
        }
        long long value;
        scanf("%lld", &value);
        if (kind == 1) {
            for (int i = l; i < r; i++) s[i] = min(s[i], value);
        } else {
            for (int i = l; i < r; i++) s[i] += value;
        }
    }
    return 0;
}
