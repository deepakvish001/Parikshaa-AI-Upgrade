#include <stdio.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    printf("%d\n", n / k);     /* counts only the full boxes and forgets the leftover mangoes */
    return 0;
}
