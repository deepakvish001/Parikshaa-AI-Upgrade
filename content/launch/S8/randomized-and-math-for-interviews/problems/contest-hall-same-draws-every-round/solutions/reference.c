#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* draws[0] is d_n, draws[1] is d_(n-1), ... Write the contestants of seats 1..n into ans[1..n]. */
void seating_after(int n, const int* draws, long long rounds, int* ans) {
    int* come = (int*)malloc((n + 1) * sizeof(int));
    int* cycle = (int*)malloc((n + 1) * sizeof(int));
    for (int s = 0; s <= n; s++) {
        come[s] = s;
        ans[s] = 0;
    }
    for (int i = n; i >= 2; i--) {
        int j = draws[n - i];
        int held = come[i];
        come[i] = come[j];
        come[j] = held;
    }
    for (int start = 1; start <= n; start++) {
        if (ans[start]) continue;
        int length = 1;
        cycle[0] = start;
        while (come[cycle[length - 1]] != start) {
            cycle[length] = come[cycle[length - 1]];
            length++;
        }
        int shift = (int)(rounds % length);
        for (int k = 0; k < length; k++) ans[cycle[k]] = cycle[(k + shift) % length];
    }
    free(come);
    free(cycle);
}

int main(void) {
    int n;
    long long rounds;
    if (scanf("%d %lld", &n, &rounds) != 2) return 0;
    int* draws = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d", &draws[i]);
    int* ans = (int*)malloc((n + 1) * sizeof(int));
    seating_after(n, draws, rounds, ans);
    for (int i = 1; i <= n; i++) printf("%d%c", ans[i], i < n ? ' ' : '\n');
    return 0;
}
