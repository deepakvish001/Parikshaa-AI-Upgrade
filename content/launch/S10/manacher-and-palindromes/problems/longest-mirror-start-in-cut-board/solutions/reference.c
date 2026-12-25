#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* queries i is l[i], r[i], 1-indexed. Write one length for each into answers. */
void mirror_starts(const char* s, int q, const int* l, const int* r, int* answers) {
    int n = strlen(s), size = 2 * n + 1;
    char* t = (char*)malloc(size);
    for (int i = 0; i < size; i++) t[i] = (i % 2) ? s[i / 2] : '#';
    int* d = (int*)calloc(size, sizeof(int));
    int center = 0, right = 0;
    for (int c = 0; c < size; c++) {
        int x = 0;
        if (c < right) {
            x = d[2 * center - c];
            if (right - c < x) x = right - c;
        }
        while (c - x - 1 >= 0 && c + x + 1 < size && t[c - x - 1] == t[c + x + 1]) x++;
        d[c] = x;
        if (c + x > right) { center = c; right = c + x; }
    }
    int base = 1;
    while (base < size) base *= 2;
    int* low = (int*)malloc(2 * base * sizeof(int));
    for (int i = 0; i < 2 * base; i++) low[i] = 1000000000;
    for (int c = 0; c < size; c++) low[base + c] = c - d[c];
    for (int i = base - 1; i > 0; i--) low[i] = low[2 * i] < low[2 * i + 1] ? low[2 * i] : low[2 * i + 1];
    for (int k = 0; k < q; k++) {
        int start = 2 * (l[k] - 1);
        int i = base + l[k] - 1 + r[k];
        while (low[i] > start) {
            while (!(i & 1)) i >>= 1;
            i--;
        }
        while (i < base) {
            i = 2 * i + 1;
            if (low[i] > start) i--;
        }
        answers[k] = i - base - start;
    }
    free(t);
    free(d);
    free(low);
}

int main(void) {
    static char s[100005];
    int q;
    if (scanf("%100000s %d", s, &q) != 2) return 0;
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &r[i]);
    mirror_starts(s, q, l, r, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
