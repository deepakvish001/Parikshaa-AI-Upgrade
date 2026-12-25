#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int a, b; } Span;

static int put(Span* out, int size, int a, int b) {
    if (size > 0 && a <= out[size - 1].b + 1) {
        if (b > out[size - 1].b) out[size - 1].b = b;
        return size;
    }
    out[size].a = a;
    out[size].b = b;
    return size + 1;
}

/* The hit levels of minute i (0-based) are wet[first[i]] .. wet[first[i + 1] - 1], increasing. Returns the fewest hauls, or -1. */
int fewest_hauls(int m, int start, int t, const int* first, const int* wet) {
    Span* gaps = (Span*)malloc((first[t] + 10) * 2 * sizeof(Span));
    Span* spans = (Span*)malloc((first[t] + 10) * 2 * sizeof(Span));
    int olds = 0, hauls = 0;
    if (start > 1) olds = put(gaps, olds, 1, start - 1);
    if (start < m) gaps[olds].a = start + 1, gaps[olds].b = m, olds++;
    for (int i = 0; i < t; i++) {
        int size = 0, j = first[i], end = first[i + 1];
        for (int g = 0; g < olds; g++) {
            int a = gaps[g].a > 1 ? gaps[g].a + 1 : 1;
            int b = gaps[g].b < m ? gaps[g].b - 1 : m;
            if (a > b) continue;
            while (j < end && wet[j] < a) size = put(spans, size, wet[j], wet[j]), j++;
            size = put(spans, size, a, b);
        }
        while (j < end) size = put(spans, size, wet[j], wet[j]), j++;
        if (size == 1 && spans[0].a == 1 && spans[0].b == m) {
            hauls++;
            size = 0;
            for (j = first[i]; j < end; j++) size = put(spans, size, wet[j], wet[j]);
            if (size == 1 && spans[0].a == 1 && spans[0].b == m) {
                hauls = -1;
                break;
            }
        }
        Span* swap = gaps;
        gaps = spans;
        spans = swap;
        olds = size;
    }
    free(gaps);
    free(spans);
    return hauls;
}

int main(void) {
    int m, t, start;
    if (scanf("%d %d %d", &m, &t, &start) != 3) return 0;
    int* first = (int*)calloc(t + 1, sizeof(int));
    int* wet = (int*)malloc(100001 * sizeof(int));
    for (int i = 0; i < t; i++) {
        int c;
        scanf("%d", &c);
        first[i + 1] = first[i] + c;
        for (int j = first[i]; j < first[i + 1]; j++) scanf("%d", &wet[j]);
    }
    printf("%d\n", fewest_hauls(m, start, t, first, wet));
    free(first);
    free(wet);
    return 0;
}
