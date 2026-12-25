#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the two totals into *spilled and *missed. */
void urn_report(int n, int c, int s, const int* add, const int* ask, long long* spilled, long long* missed) {
    long long level = s;
    *spilled = 0;
    *missed = 0;
    for (int i = 0; i < n; i++) {
        level += add[i];
        if (level > c) {
            *spilled += level - c;
            level = c;
        }
        level -= ask[i];
        if (level < 0) {
            *missed -= level;
            level = 0;
        }
    }
}

int main(void) {
    int n, c, s;
    if (scanf("%d %d %d", &n, &c, &s) != 3) return 0;
    int* add = (int*)malloc(n * sizeof(int));
    int* ask = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &add[i]);
    for (int i = 0; i < n; i++) scanf("%d", &ask[i]);
    long long spilled, missed;
    urn_report(n, c, s, add, ask, &spilled, &missed);
    printf("%lld %lld\n", spilled, missed);
    free(add);
    free(ask);
    return 0;
}
