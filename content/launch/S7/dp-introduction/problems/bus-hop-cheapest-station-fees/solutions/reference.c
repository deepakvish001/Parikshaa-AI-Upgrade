#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int cheapest_ride(const int* fee, int n) {
    int before = fee[0];
    int last = n > 1 ? fee[0] + fee[1] : fee[0];
    for (int i = 2; i < n; i++) {
        int now = fee[i] + (before < last ? before : last);
        before = last;
        last = now;
    }
    return last;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* fee = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &fee[i]);
    printf("%d\n", cheapest_ride(fee, n));
    free(fee);
    return 0;
}
