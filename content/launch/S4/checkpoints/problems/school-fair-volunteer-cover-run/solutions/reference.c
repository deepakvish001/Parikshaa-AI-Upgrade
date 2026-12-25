#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Team j stays from slot l[j] to r[j] with v[j] members. Return the longest safe run. */
int longest_covered(int n, long long need, const int* l, const int* r, const int* v, int q) {
    long long* change = (long long*)calloc(n + 2, sizeof(long long));
    for (int j = 0; j < q; j++) {
        change[l[j]] += v[j];
        change[r[j] + 1] -= v[j];
    }
    long long now = 0;
    int run = 0, best = 0;
    for (int slot = 1; slot <= n; slot++) {
        now += change[slot];
        run = now >= need ? run + 1 : 0;
        if (run > best) best = run;
    }
    free(change);
    return best;
}

int main(void) {
    int n, q;
    long long need;
    if (scanf("%d %d %lld", &n, &q, &need) != 3) return 0;
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* v = (int*)malloc(q * sizeof(int));
    for (int j = 0; j < q; j++) scanf("%d %d %d", &l[j], &r[j], &v[j]);
    printf("%d\n", longest_covered(n, need, l, r, v, q));
    free(l);
    free(r);
    free(v);
    return 0;
}
