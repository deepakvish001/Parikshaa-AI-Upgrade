#include <stdio.h>

static long long overs[100000], balls[100000];

/* One over is 6 balls, so the spell o.b is 6 * o + b balls. */
long long total_balls(const long long *overs, const long long *balls, int k) {
    long long total = 0;
    for (int i = 0; i < k; i++) total += 6 * overs[i] + balls[i];
    return total;
}

/* Print in cricket notation: full overs, a dot, then the balls left over (0..5). */
void print_overs(long long total) {
    printf("%lld.%lld\n", total / 6, total % 6);
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    for (int i = 0; i < k; i++) scanf("%lld %lld", &overs[i], &balls[i]);
    print_overs(total_balls(overs, balls, k));
    return 0;
}
