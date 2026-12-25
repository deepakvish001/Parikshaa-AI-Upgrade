#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

/* writes the needed planks in increasing order and returns how many, or -1 when there is no filling */
int needed_planks(int w, int n, const int* a, int* needed) {
    int words = w / 64 + 1;
    uint64_t* before = (uint64_t*)calloc((size_t)(n + 1) * words, sizeof(uint64_t));
    before[0] = 1;
    for (int i = 0; i < n; i++) {
        uint64_t* from = before + (size_t)i * words;
        uint64_t* to = from + words;
        int q = a[i] / 64, r = a[i] % 64;
        for (int k = 0; k < words; k++) {
            uint64_t v = from[k];
            if (k >= q) v |= from[k - q] << r;
            if (r > 0 && k > q) v |= from[k - q - 1] >> (64 - r);
            to[k] = v;
        }
    }
    if (!(before[(size_t)n * words + w / 64] >> (w % 64) & 1)) return -1;
    uint64_t* open = (uint64_t*)calloc(words, sizeof(uint64_t));
    open[w / 64] |= (uint64_t)1 << (w % 64);
    int k_found = 0;
    for (int i = n - 1; i >= 0; i--) {
        const uint64_t* from = before + (size_t)i * words;
        int other = 0;
        for (int k = 0; k < words && !other; k++) other = (from[k] & open[k]) != 0;
        if (!other) needed[k_found++] = i + 1;
        int q = a[i] / 64, r = a[i] % 64;
        for (int k = 0; k + q < words; k++) {
            uint64_t v = open[k + q] >> r;
            if (r > 0 && k + q + 1 < words) v |= open[k + q + 1] << (64 - r);
            open[k] |= v;
        }
    }
    for (int i = 0, j = k_found - 1; i < j; i++, j--) {
        int t = needed[i];
        needed[i] = needed[j];
        needed[j] = t;
    }
    free(before);
    free(open);
    return k_found;
}

int main(void) {
    static int a[2000], needed[2000];
    int n, w;
    if (scanf("%d %d", &n, &w) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int k = needed_planks(w, n, a, needed);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d%c", needed[i], i + 1 < k ? ' ' : '\n');
    return 0;
}
