#include <stdio.h>
#include <stdlib.h>

/* Subtract the target from every match day: a stretch has average >= target exactly when its sum of
   (r - target) is >= 0, that is, when P[j] >= P[i] for prefix sums P. We want the widest such pair
   i < j. Only prefix positions lower than everything before them can be the best start; they form
   a falling stack. Then j walks from the right end and pops every start it can use. */
int longest_stretch(const long long *r, int n, long long target) {
    long long *p = malloc(sizeof(long long) * (n + 1));
    int *st = malloc(sizeof(int) * (n + 1));
    int top = 0, best = 0;
    p[0] = 0;
    for (int i = 0; i < n; i++) p[i + 1] = p[i] + r[i] - target;
    for (int i = 0; i <= n; i++)
        if (top == 0 || p[i] < p[st[top - 1]]) st[top++] = i;
    for (int j = n; j >= 1; j--) {
        while (top > 0 && p[st[top - 1]] <= p[j]) {
            int i = st[--top];
            if (j - i > best) best = j - i;
        }
    }
    free(p);
    free(st);
    return best;
}

int main(void) {
    int n;
    long long target;
    if (scanf("%d %lld", &n, &target) != 2) return 0;
    long long *r = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &r[i]);
    printf("%d\n", longest_stretch(r, n, target));
    free(r);
    return 0;
}
