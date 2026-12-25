#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_gain(int n, int m, int B, const int* mcost, const int* mgain, const int* owner, const int* acost,
              const int* again) {
    static int best[5005], take[5005];
    for (int j = 0; j < n; j++) {
        int base = mcost[j];
        if (base > B) continue;
        int size = B - base + 1;
        for (int c = 0; c < size; c++) take[c] = best[c] + mgain[j];
        for (int k = 0; k < m; k++) {
            if (owner[k] != j + 1) continue;
            for (int c = size - 1; c >= acost[k]; c--)
                if (take[c - acost[k]] + again[k] > take[c]) take[c] = take[c - acost[k]] + again[k];
        }
        for (int c = base; c <= B; c++)
            if (take[c - base] > best[c]) best[c] = take[c - base];
    }
    return best[B];
}

int main(void) {
    int n, m, B, mcost[200], mgain[200], owner[800], acost[800], again[800];
    if (scanf("%d %d %d", &n, &m, &B) != 3) return 0;
    for (int j = 0; j < n; j++) scanf("%d %d", &mcost[j], &mgain[j]);
    for (int k = 0; k < m; k++) scanf("%d %d %d", &owner[k], &acost[k], &again[k]);
    printf("%d\n", best_gain(n, m, B, mcost, mgain, owner, acost, again));
    return 0;
}
