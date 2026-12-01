#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    if (n == 1) {
        printf("0\n");
        free(a);
        return 0;
    }
    /* end: farthest stone with the current jumps; far: farthest stone with 1 more jump */
    long long jumps = 0, end = 0, far = 0;
    for (int i = 0; i < n - 1; i++) {
        if (i + a[i] > far) far = i + a[i];
        if (i == end) {
            if (far <= i) {
                printf("-1\n");
                free(a);
                return 0;
            }
            jumps++;
            end = far;
            if (end >= n - 1) break;
        }
    }
    printf("%lld\n", jumps);
    free(a);
    return 0;
}
