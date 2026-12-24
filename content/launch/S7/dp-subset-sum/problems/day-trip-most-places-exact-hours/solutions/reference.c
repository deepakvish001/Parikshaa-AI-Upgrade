#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the most places whose times add up to exactly t, or -1. */
int most_places(int n, int t, const int* d) {
    static int best[10001];
    for (int s = 1; s <= t; s++) best[s] = -1;
    best[0] = 0;
    for (int i = 0; i < n; i++) {
        int x = d[i];
        for (int s = t; s >= x; s--) {
            if (best[s - x] >= 0 && best[s - x] + 1 > best[s]) best[s] = best[s - x] + 1;
        }
    }
    return best[t];
}

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int d[100];
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    printf("%d\n", most_places(n, t, d));
    return 0;
}
