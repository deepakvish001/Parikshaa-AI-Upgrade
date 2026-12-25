#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int drunk = n, empty = n;
    while (empty >= k) {
        empty = empty - k + 1;
        drunk++;
    }
    printf("%d\n", drunk);
    return 0;
}
