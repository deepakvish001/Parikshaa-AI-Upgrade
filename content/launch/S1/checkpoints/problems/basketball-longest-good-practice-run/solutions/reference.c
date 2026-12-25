#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n, k, run = 0, best = 0;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) {
        int baskets;
        scanf("%d", &baskets);
        run = baskets >= k ? run + 1 : 0;
        if (run > best) best = run;
    }
    printf("%d\n", best);
    return 0;
}
