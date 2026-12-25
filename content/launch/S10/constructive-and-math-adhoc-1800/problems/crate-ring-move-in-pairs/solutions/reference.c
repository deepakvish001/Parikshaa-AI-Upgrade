#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) { return *(const int*)a - *(const int*)b; }

long long fewest_pair_moves(const char* s, const char* t) {
    int n = strlen(s), surplus = 0;
    int* prefix = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        int have = (s[i] == 'L') != (i % 2 == 1);
        int want = (t[i] == 'L') != (i % 2 == 1);
        surplus += have - want;
        prefix[i] = surplus;
    }
    if (surplus != 0) {
        free(prefix);
        return -1;
    }
    qsort(prefix, n, sizeof(int), by_value);
    long long moves = 0, middle = prefix[n / 2];
    for (int i = 0; i < n; i++) moves += llabs(prefix[i] - middle);
    free(prefix);
    return moves;
}

int main(void) {
    int n;
    static char s[200005], t[200005];
    if (scanf("%d %200000s %200000s", &n, s, t) != 3) return 0;
    printf("%lld\n", fewest_pair_moves(s, t));
    return 0;
}
