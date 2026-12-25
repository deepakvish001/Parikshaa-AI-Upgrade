#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    int used = 0, done = 0;
    for (int i = 0; i < n; i++) {
        int a;
        scanf("%d", &a);
        if (used + a > T) break;
        used += a;
        done++;
    }
    printf("%d\n", done);
    return 0;
}
