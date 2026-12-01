#include <stdio.h>

int main(void) {
    int s, k;
    if (scanf("%d %d", &s, &k) != 2) return 0;
    int share = s / k;
    int left = s % k;
    printf("%d %d\n", share, left);
    return 0;
}
