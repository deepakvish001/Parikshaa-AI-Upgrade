#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n, best, times = 1;
    if (scanf("%d %d", &n, &best) != 2) return 0;
    for (int i = 1; i < n; i++) {
        int s;
        scanf("%d", &s);
        if (s > best) {
            best = s;
            times = 1;
        } else if (s == best) times++;
    }
    printf("%d %d\n", best, times);
    return 0;
}
