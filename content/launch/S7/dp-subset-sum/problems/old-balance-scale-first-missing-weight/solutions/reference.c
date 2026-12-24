#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the smallest g >= 1 that cannot be weighed. */
int first_missing(int n, const int* w) {
    static char can[10002], fresh[10002];
    can[0] = 1;
    int top = 0;
    for (int i = 0; i < n; i++) {
        int x = w[i];
        memcpy(fresh, can, sizeof(can));
        for (int d = 0; d <= top; d++) {
            if (can[d]) {
                fresh[d + x] = 1;
                fresh[abs(d - x)] = 1;
            }
        }
        top += x;
        memcpy(can, fresh, sizeof(can));
    }
    int g = 1;
    while (can[g]) g++;
    return g;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int w[100];
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%d\n", first_missing(n, w));
    return 0;
}
