#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long a, b;
} Stay;

/* Sort by the last day; on the same last day, the later first day (shorter stay) first. */
static int by_end(const void *x, const void *y) {
    const Stay *s = x, *t = y;
    if (s->b != t->b) return s->b < t->b ? -1 : 1;
    if (s->a != t->a) return s->a > t->a ? -1 : 1;
    return 0;
}

int fewest_photo_days(Stay *stays, int n) {
    qsort(stays, n, sizeof(Stay), by_end);
    long long p1 = -1, p2 = -1; /* the two latest photo days chosen so far, p1 < p2 */
    int days = 0;
    for (int i = 0; i < n; i++) {
        long long a = stays[i].a, b = stays[i].b;
        if (a <= p1) continue;
        if (a <= p2) {
            /* Only p2 is inside: add the last day b. */
            p1 = p2;
            p2 = b;
            days += 1;
        } else {
            /* No photo day inside: add the last two days b - 1 and b. */
            p1 = b - 1;
            p2 = b;
            days += 2;
        }
    }
    return days;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Stay *stays = malloc(n * sizeof(Stay));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &stays[i].a, &stays[i].b);
    printf("%d\n", fewest_photo_days(stays, n));
    return 0;
}
