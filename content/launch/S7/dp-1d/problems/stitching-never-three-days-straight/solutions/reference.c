#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_stitching(int n, const int* earn) {
    long long rest = 0, one = 0, two = 0;
    for (int i = 0; i < n; i++) {
        long long best = rest > one ? rest : one;
        if (two > best) best = two;
        two = one + earn[i];
        one = rest + earn[i];
        rest = best;
    }
    long long answer = rest > one ? rest : one;
    return two > answer ? two : answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* earn = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &earn[i]);
    printf("%lld\n", best_stitching(n, earn));
    free(earn);
    return 0;
}
