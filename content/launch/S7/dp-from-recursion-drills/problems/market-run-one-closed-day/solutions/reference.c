#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_run(int n, const int* days, int f) {
    int plain = days[0], shut = -1000000000, best = days[0];
    for (int i = 1; i < n; i++) {
        int x = days[i];
        int stay = shut + x, close = plain - f;
        shut = stay > close ? stay : close;
        plain = plain > 0 ? plain + x : x;
        if (plain > best) best = plain;
        if (shut > best) best = shut;
    }
    return best;
}

int main(void) {
    int n, f;
    if (scanf("%d %d", &n, &f) != 2) return 0;
    int* days = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &days[i]);
    printf("%d\n", best_run(n, days, f));
    free(days);
    return 0;
}
