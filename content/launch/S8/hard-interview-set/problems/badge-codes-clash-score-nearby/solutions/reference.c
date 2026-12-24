#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long strong_pairs(int n, const int* code, int d, int k) {
    int* have[17];
    for (int b = 0; b < 17; b++) have[b] = (int*)calloc(1 << (17 - b), sizeof(int));
    long long total = 0;
    for (int j = 0; j < n; j++) {
        int x = code[j];
        if (j > d)
            for (int b = 0; b < 17; b++) have[b][code[j - d - 1] >> b]--;
        int got = 0;
        for (int b = 16; b >= 0; b--)
            if (!((k >> b) & 1)) got += have[b][(x >> b) ^ (k >> b) ^ 1];
        got += have[0][x ^ k];
        total += got;
        for (int b = 0; b < 17; b++) have[b][x >> b]++;
    }
    return total;
}

int main(void) {
    int n, d, k;
    if (scanf("%d %d %d", &n, &d, &k) != 3) return 0;
    int* code = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &code[i]);
    printf("%lld\n", strong_pairs(n, code, d, k));
    return 0;
}
