#include <stdio.h>
#include <stdlib.h>

static int cmp_ll(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return x < y ? -1 : (x > y);
}

static int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return x < y ? -1 : (x > y);
}

/* A max-heap of ints. */
static int *hp;
static int hn = 0;

static void push(int x) {
    int i = hn++;
    hp[i] = x;
    while (i > 0 && hp[(i - 1) / 2] < hp[i]) {
        int t = hp[i]; hp[i] = hp[(i - 1) / 2]; hp[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

static int pop(void) {
    int top = hp[0];
    hp[0] = hp[--hn];
    int i = 0;
    for (;;) {
        int l = 2 * i + 1, r = l + 1, m = i;
        if (l < hn && hp[l] > hp[m]) m = l;
        if (r < hn && hp[r] > hp[m]) m = r;
        if (m == i) break;
        int t = hp[i]; hp[i] = hp[m]; hp[m] = t;
        i = m;
    }
    return top;
}

/* Helpers from the weakest up. Before a helper chooses, every chore he is strong enough for
   goes into a max-heap of pay; he takes the best-paying one. */
long long best_pay(int n, const int *r, const int *p, int m, int *s) {
    long long *chores = malloc(n * sizeof(long long)); /* need * 2^20 + pay */
    for (int i = 0; i < n; i++) chores[i] = ((long long)r[i] << 20) | p[i];
    qsort(chores, n, sizeof(long long), cmp_ll);
    qsort(s, m, sizeof(int), cmp_int);
    hp = malloc((n + 1) * sizeof(int));
    long long total = 0;
    int i = 0;
    for (int j = 0; j < m; j++) {
        while (i < n && (chores[i] >> 20) <= s[j]) {
            push((int)(chores[i] & ((1 << 20) - 1)));
            i++;
        }
        if (hn > 0) total += pop();
    }
    free(chores);
    free(hp);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int *r = malloc(n * sizeof(int)), *p = malloc(n * sizeof(int)), *s = malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &r[i]);
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    for (int j = 0; j < m; j++) scanf("%d", &s[j]);
    printf("%lld\n", best_pay(n, r, p, m, s));
    return 0;
}
