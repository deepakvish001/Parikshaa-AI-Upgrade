#include <stdio.h>
#include <stdlib.h>

static int p[100000], s[100000];

static int cmp_int(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &p[i]);
        s[i] = p[i];
    }
    /* The fixed shelf can only be the sorted copy. */
    qsort(s, n, sizeof(int), cmp_int);
    int cnt = 0, first = 0, second = 0;
    for (int i = 0; i < n; i++) {
        if (p[i] != s[i]) {
            cnt++;
            if (cnt == 1) first = i + 1;
            if (cnt == 2) second = i + 1;
        }
    }
    /* 1 swap changes exactly 2 places. */
    if (cnt == 0) printf("0 0\n");
    else if (cnt == 2) printf("%d %d\n", first, second);
    else printf("-1\n");
    return 0;
}
