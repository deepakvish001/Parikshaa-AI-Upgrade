#include <stdio.h>

static long long overs[100000], balls[100000];

/* Return the total number of balls in all spells. Spell i is overs[i] overs and balls[i] balls. */
long long total_balls(const long long *overs, const long long *balls, int k) {
    /* TODO: your code here */
    return 0;
}

/* Print total balls in cricket notation, for example 62 balls -> 10.2 */
void print_overs(long long total) {
    /* TODO: your code here */
    printf("0.0\n");
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    for (int i = 0; i < k; i++) scanf("%lld %lld", &overs[i], &balls[i]);
    print_overs(total_balls(overs, balls, k));
    return 0;
}
