#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int m; const int* name; } Name;

static void least_rotation(const int* d, int m, int* out) {
    int i = 0, j = 1, same = 0;
    while (i < m && j < m && same < m) {
        int a = d[(i + same) % m], b = d[(j + same) % m];
        if (a == b) { same++; continue; }
        if (a > b) i += same + 1; else j += same + 1;
        if (i == j) j++;
        same = 0;
    }
    int start = i < j ? i : j;
    for (int t = 0; t < m; t++) out[t] = d[(start + t) % m];
}

static int by_name(const void* p, const void* q) {
    const Name* a = p;
    const Name* b = q;
    if (a->m != b->m) return a->m < b->m ? -1 : 1;
    for (int t = 0; t < a->m; t++)
        if (a->name[t] != b->name[t]) return a->name[t] < b->name[t] ? -1 : 1;
    return 0;
}
/* disc i has length len[i] and numbers disc[i][0..]. Return the number of matching pairs. */
long long matching_pairs(int k, int n, const int* len, int** disc) {
    Name* names = malloc(n * sizeof *names);
    for (int i = 0; i < n; i++) {
        int m = len[i];
        int* diff = malloc(m * sizeof(int));
        int* turned = malloc(m * sizeof(int));
        int* a = malloc(m * sizeof(int));
        int* b = malloc(m * sizeof(int));
        for (int t = 0; t < m; t++) diff[t] = (disc[i][(t + 1) % m] - disc[i][t] + k) % k;
        for (int t = 0; t < m; t++) turned[t] = (k - diff[m - 1 - t]) % k;
        least_rotation(diff, m, a);
        least_rotation(turned, m, b);
        int t = 0;
        while (t < m && a[t] == b[t]) t++;
        names[i].m = m;
        names[i].name = (t == m || a[t] < b[t]) ? a : b;
        free(diff);
        free(turned);
    }
    qsort(names, n, sizeof *names, by_name);
    long long total = 0, group = 0;
    for (int i = 0; i < n; i++) {
        group = (i && by_name(&names[i - 1], &names[i]) == 0) ? group + 1 : 0;
        total += group;
    }
    free(names);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* len = malloc(n * sizeof(int));
    int** disc = malloc(n * sizeof(int*));
    for (int i = 0; i < n; i++) {
        scanf("%d", &len[i]);
        disc[i] = malloc(len[i] * sizeof(int));
        for (int t = 0; t < len[i]; t++) scanf("%d", &disc[i][t]);
    }
    printf("%lld\n", matching_pairs(k, n, len, disc));
    return 0;
}
