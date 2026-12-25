#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long total_left(int n, const int* a) {
    int (*ends)[48] = malloc(n * sizeof *ends);
    long long (*sums)[48] = malloc(n * sizeof *sums);
    int* count = (int*)calloc(n, sizeof(int));
    long long* whole = (long long*)calloc(n + 1, sizeof(long long));
    long long total = 0;
    for (int x = n - 1; x >= 0; x--) {
        int level = a[x], last = x, size = 1;
        long long before = 0;
        ends[x][0] = x;
        sums[x][0] = 0;
        while (1) {
            int y = last + 1;
            if (y == n) {
                whole[x] = before + 1;
                break;
            }
            int step = level - a[y];
            if (step < 0 || step >= count[y]) {
                whole[x] = before + (n - last) + whole[y];
                break;
            }
            int reach = ends[y][step];
            before += reach - last + sums[y][step];
            last = reach;
            level++;
            ends[x][size] = last;
            sums[x][size++] = before;
        }
        count[x] = size;
        total += whole[x];
    }
    free(ends);
    free(sums);
    free(count);
    free(whole);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", total_left(n, a));
    free(a);
    return 0;
}
