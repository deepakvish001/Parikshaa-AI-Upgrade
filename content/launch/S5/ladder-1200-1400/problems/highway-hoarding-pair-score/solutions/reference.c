#include <stdio.h>
#include <stdlib.h>

/* Returns 1 and sets *best when some pair is allowed, else returns 0. Scores need long long. */
int best_pair(const long long* x, const long long* h, int n, long long k, long long* best) {
    int* dq = malloc(sizeof(int) * n);
    int head = 0, tail = 0, found = 0;
    for (int j = 0; j < n; j++) {
        while (head < tail && x[dq[head]] < x[j] - k) head++; /* out of the window */
        if (head < tail) {
            int i = dq[head];
            long long score = h[i] - x[i] + h[j] + x[j];
            if (!found || score > *best) {
                found = 1;
                *best = score;
            }
        }
        while (head < tail && h[dq[tail - 1]] - x[dq[tail - 1]] <= h[j] - x[j]) tail--;
        dq[tail++] = j;
    }
    free(dq);
    return found;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long* x = malloc(sizeof(long long) * n);
    long long* h = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    long long best = 0;
    if (best_pair(x, h, n, k, &best)) printf("%lld\n", best);
    else printf("NO PAIR\n");
    free(x);
    free(h);
    return 0;
}
