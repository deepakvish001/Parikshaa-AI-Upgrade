#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    scanf("%d %d", &n, &q);
    vector<int> parent(n + 1, 0);
    vector<long long> base(n + 1, 0), lack(n + 1);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) {
        int s;
        scanf("%d", &s);
        base[i] = -s;
    }
    for (int i = 1; i <= n; i++) {
        int d;
        scanf("%d", &d);
        base[i] += d;
    }
    while (q--) {
        int t;
        scanf("%d", &t);
        lack = base;
        for (int v = n; v >= 1; v--) {
            lack[v] -= t;
            if (lack[v] > 0 && v > 1) lack[parent[v]] += lack[v];
        }
        printf("%lld\n", max(0LL, lack[1]));
    }
}
