#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int min_slabs(int n) {
    int* best = (int*)calloc(n + 1, sizeof(int));
    for (int m = 1; m <= n; m++) {
        int low = 5;
        for (int s = 1; s * s <= m; s++)
            if (best[m - s * s] < low) low = best[m - s * s];
        best[m] = low + 1;
    }
    int answer = best[n];
    free(best);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    printf("%d\n", min_slabs(n));
    return 0;
}
