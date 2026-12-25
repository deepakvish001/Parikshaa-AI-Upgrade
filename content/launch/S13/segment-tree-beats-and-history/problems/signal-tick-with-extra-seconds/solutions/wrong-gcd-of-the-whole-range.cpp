#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k, q;
    scanf("%d %d %d", &n, &k, &q);
    vector<int> cycle(n);
    for (int i = 0; i < n; i++) {
        if (i < k) scanf("%d", &cycle[i]);
        else cycle[i] = cycle[i - k];
    }
    while (q--) {
        int kind, l, r, value;
        scanf("%d %d %d", &kind, &l, &r);
        int* c = cycle.data();
        if (kind == 2) {
            c[l - 1] = r;
            continue;
        }
        l--;
        scanf("%d", &value);
        if (kind == 1) {
            for (int i = l; i < r; i++) c[i] = min(c[i], value);
            continue;
        }
        int tick = c[l] + value;
        for (int i = l + 1; i < r && tick > 1; i++) {
            if (c[i] != c[i - 1] && (c[i] + value) % tick != 0) tick = __gcd(tick, c[i] + value);
        }
        printf("%d\n", tick);
    }
    return 0;
}
