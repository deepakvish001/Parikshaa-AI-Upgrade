#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cheapest_fire(long long S, int n, const int* w, const int* c) {
    const long long INF = 1LL << 60;
    long long wood = w[0], one = c[0], two = INF;
    for (int i = 1; i < n; i++) {
        long long coal = one < two ? one : two;
        long long nwood = w[i] + (wood < coal + S ? wood : coal + S);
        long long none = c[i] + wood + S;
        two = c[i] + one;
        wood = nwood;
        one = none;
    }
    long long coal = one < two ? one : two;
    return wood < coal ? wood : coal;
}

int main(void) {
    static int w[100000], c[100000];
    int n, S;
    if (scanf("%d %d", &n, &S) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", cheapest_fire(S, n, w, c));
    return 0;
}
