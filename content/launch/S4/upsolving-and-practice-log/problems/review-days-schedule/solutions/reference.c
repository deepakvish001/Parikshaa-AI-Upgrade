#include <stdio.h>
#include <stdlib.h>

static int days[80000];

static int cmp_int(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    /* A mistake made on day x comes back on days x + 1, x + 3, x + 7 and x + 21. */
    for (int k = 0; k < m; k++) {
        int x;
        scanf("%d", &x);
        days[4 * k] = x + 1;
        days[4 * k + 1] = x + 3;
        days[4 * k + 2] = x + 7;
        days[4 * k + 3] = x + 21;
    }
    int len = 4 * m;
    qsort(days, len, sizeof(int), cmp_int);
    /* Count the runs first, so the count line can be printed before them. */
    int runs = 1;
    for (int i = 1; i < len; i++)
        if (days[i] != days[i - 1]) runs++;
    printf("%d\n", runs);
    int day = days[0], cnt = 1;
    for (int i = 1; i < len; i++) {
        if (days[i] == day) {
            cnt++;
        } else {
            printf("%d %d\n", day, cnt);
            day = days[i];
            cnt = 1;
        }
    }
    printf("%d %d\n", day, cnt);
    return 0;
}
