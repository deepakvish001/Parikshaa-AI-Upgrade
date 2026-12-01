#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int prev = -1;
    int run = 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        if (x > prev) {
            run += 1;
        } else {
            run = 1;
        }
        if (run > best) {
            best = run;
        }
        prev = x;
    }
    printf("%d\n", best);
    return 0;
}
