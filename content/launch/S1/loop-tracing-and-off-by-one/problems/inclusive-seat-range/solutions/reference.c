#include <stdio.h>

int main(void) {
    int f, l;
    if (scanf("%d %d", &f, &l) != 2) return 0;
    int count = 0;
    long long total = 0;
    for (int i = f; i <= l; i++) {           /* seats f, f + 1, ..., l (both ends included) */
        count++;
        total += i;
    }
    printf("%d %lld\n", count, total);
    return 0;
}
