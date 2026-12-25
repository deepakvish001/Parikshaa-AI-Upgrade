#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up[i] for i = 2..n; kind[0] is about part 1. Returns the value and writes the flips. */
int fewest_switches(int n, const int* up, const char* kind, int* flips) {
    const int FAR = 1000000000;
    int* total0 = (int*)calloc(n + 1, sizeof(int));
    int* total1 = (int*)calloc(n + 1, sizeof(int));
    int* least0 = (int*)malloc((n + 1) * sizeof(int));
    int* least1 = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) least0[i] = least1[i] = FAR;
    int zero = 0, one = 0;
    for (int v = n; v >= 1; v--) {
        char c = kind[v - 1];
        if (c == 'A') { zero = least0[v]; one = total1[v]; }
        else if (c == 'O') { zero = total0[v]; one = least1[v]; }
        else { zero = c == '0' ? 0 : 1; one = 1 - zero; }
        if (v > 1) {
            int p = up[v];
            total0[p] += zero;
            total1[p] += one;
            if (zero < least0[p]) least0[p] = zero;
            if (one < least1[p]) least1[p] = one;
        }
    }
    free(total0);
    free(total1);
    free(least0);
    free(least1);
    *flips = zero == 0 ? one : zero;
    return zero == 0 ? 0 : 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* up = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    char* kind = (char*)malloc(n + 2);
    scanf("%s", kind);
    int flips;
    int value = fewest_switches(n, up, kind, &flips);
    printf("%d %d\n", value, flips);
    return 0;
}
