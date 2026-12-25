#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_ll(const void* a, const void* b) { long long x = *(const long long*)a, y = *(const long long*)b; return (x > y) - (x < y); }
/* pos[i], dir[i] describe porter i + 1. For question j write porter[j] and second[j]. */
void leave_order(int n, int L, int q, const int* pos, const char* dir, const int* ks, int* porter, long long* second) {
    long long* times = (long long*)malloc(n * sizeof(long long));
    long long* order = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        times[i] = dir[i] == 'E' ? (long long)L - pos[i] : (long long)L + pos[i];
        order[i] = (long long)pos[i] * 100000 + i + 1;
    }
    qsort(times, n, sizeof(long long), cmp_ll);
    qsort(order, n, sizeof(long long), cmp_ll);
    for (int j = 0; j < q; j++) {
        porter[j] = (int)(order[n - ks[j]] % 100000);
        second[j] = times[ks[j] - 1];
    }
    free(times);
    free(order);
}

int main(void) {
    int n, L, q;
    if (scanf("%d %d %d", &n, &L, &q) != 3) return 0;
    int* pos = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &pos[i]);
    char* dir = (char*)malloc(n + 2);
    scanf("%s", dir);
    int* ks = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d", &ks[i]);
    int* porter = (int*)malloc(q * sizeof(int));
    long long* second = (long long*)malloc(q * sizeof(long long));
    leave_order(n, L, q, pos, dir, ks, porter, second);
    for (int i = 0; i < q; i++) printf("%d %lld\n", porter[i], second[i]);
    return 0;
}
