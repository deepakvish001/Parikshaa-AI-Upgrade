#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int longest_fill(int L, int n, const int* w) {
    char* can = (char*)calloc(L + 1, 1);
    can[0] = 1;
    for (int i = 0; i < n; i++)
        for (int t = L; t >= w[i]; t--)
            if (can[t - w[i]]) can[t] = 1;
    int best = L;
    while (!can[best]) best--;
    free(can);
    return best;
}

int main(void) {
    int n, L, w[100];
    if (scanf("%d %d", &n, &L) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%d\n", longest_fill(L, n, w));
    return 0;
}
