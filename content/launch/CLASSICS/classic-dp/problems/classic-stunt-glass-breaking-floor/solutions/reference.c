#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the fewest drops that always find the breaking floor. */
int fewest_drops(int k, int n) {
    if (k == 1) return n;
    long long reach[101] = {0};
    int drops = 0;
    while (reach[k] < n) {
        drops++;
        for (int e = k; e >= 1; e--) reach[e] += reach[e - 1] + 1;
    }
    return drops;
}

int main(void) {
    int k, n;
    if (scanf("%d %d", &k, &n) != 2) return 0;
    printf("%d\n", fewest_drops(k, n));
    return 0;
}
