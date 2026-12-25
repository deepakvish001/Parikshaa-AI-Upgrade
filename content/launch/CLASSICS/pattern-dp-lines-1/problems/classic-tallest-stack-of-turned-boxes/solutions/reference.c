#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_small_side_down(const void* p, const void* q) {
    const int* a = (const int*)p;
    const int* b = (const int*)q;
    for (int k = 0; k < 3; k++)
        if (a[k] != b[k]) return b[k] - a[k];
    return 0;
}

/* sides holds 3 numbers for each of the n cartons. Returns the greatest height. */
long long tallest_stack(int* sides, int n) {
    for (int i = 0; i < n; i++) {
        int* box = sides + 3 * i;
        for (int a = 0; a < 2; a++)
            for (int b = 0; b < 2 - a; b++)
                if (box[b] > box[b + 1]) {
                    int t = box[b];
                    box[b] = box[b + 1];
                    box[b + 1] = t;
                }
    }
    qsort(sides, n, 3 * sizeof(int), by_small_side_down);
    long long* best = (long long*)malloc(n * sizeof(long long));
    long long answer = 0;
    for (int i = 0; i < n; i++) {
        long long top = 0;
        for (int j = 0; j < i; j++)
            if (sides[3 * j + 1] >= sides[3 * i + 1] && sides[3 * j + 2] >= sides[3 * i + 2] && best[j] > top) top = best[j];
        best[i] = top + sides[3 * i + 2];
        if (best[i] > answer) answer = best[i];
    }
    free(best);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* sides = (int*)malloc(3 * n * sizeof(int));
    for (int i = 0; i < 3 * n; i++) scanf("%d", &sides[i]);
    printf("%lld\n", tallest_stack(sides, n));
    free(sides);
    return 0;
}
