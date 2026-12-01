#include <stdio.h>

/* The template: 1 call per test case. k reaches 10^18: keep it in long long.
   solve() writes the sizes after k nights, biggest first, into res and returns how many. */
int solve(int *trays, int n, long long k, int *res) {
    /* TODO */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static int trays[3000], res[3001];
    while (t--) {
        int n;
        long long k;
        if (scanf("%d %lld", &n, &k) != 2) return 0;
        for (int i = 0; i < n; i++) if (scanf("%d", &trays[i]) != 1) return 0;
        int m = solve(trays, n, k, res);
        for (int i = 0; i < m; i++) printf(i ? " %d" : "%d", res[i]);
        printf("\n");
    }
    return 0;
}
