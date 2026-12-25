#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Walk i goes from from[i] to to[i]; write its steps into answers[i]. */
void walk_steps(long long w, int q, const long long* from, const long long* to, long long* answers) {
    for (int i = 0; i < q; i++) {
        long long r1 = (from[i] - 1) / w, c1 = (from[i] - 1) % w;
        long long r2 = (to[i] - 1) / w, c2 = (to[i] - 1) % w;
        c1 = r1 % 2 ? w - c1 : c1 + 1;
        c2 = r2 % 2 ? w - c2 : c2 + 1;
        long long steps;
        if (r1 == r2) steps = llabs(c1 - c2);
        else {
            long long left = c1 + c2, right = 2 * (w + 1) - c1 - c2;
            steps = llabs(r1 - r2) + (left < right ? left : right);
        }
        answers[i] = steps;
    }
}

int main(void) {
    long long w;
    int q;
    if (scanf("%lld %d", &w, &q) != 2) return 0;
    static long long from[40000], to[40000], answers[40000];
    for (int i = 0; i < q; i++) scanf("%lld %lld", &from[i], &to[i]);
    walk_steps(w, q, from, to, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}
