#include <stdio.h>
#include <stdlib.h>

/* C has no ready-made hash set, so this version writes the key of every cell on the walk
   (n + 1 of them, the start included), sorts the keys and counts the different ones. */
static char s[200005];
static long long keys[200001];

static int cmp_ll(const void *p, const void *q) {
    long long a = *(const long long *)p, b = *(const long long *)q;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d %200000s", &n, s) != 2) return 0;
    const long long OFF = 200000, M = 400001;
    long long x = 0, y = 0;
    keys[0] = (x + OFF) * M + (y + OFF);
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c == 'U') y++;
        else if (c == 'D') y--;
        else if (c == 'L') x--;
        else x++;
        keys[i + 1] = (x + OFF) * M + (y + OFF);
    }
    qsort(keys, n + 1, sizeof(long long), cmp_ll);
    int distinct = 1;
    for (int i = 1; i <= n; i++)
        if (keys[i] != keys[i - 1]) distinct++;
    printf("%d\n", distinct);
    return 0;
}
