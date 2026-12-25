#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[j], b[j] are the coolies of chat j+1. Writes the n answers into answer. */
void enough_at(int n, int k, int m, const int* a, const int* b, int* answer) {
    for (int i = 0; i < n; i++) answer[i] = k == 1 ? 0 : -1;
    if (k == 1) return;
    int words = (n + 63) / 64, width = 1;
    while ((1 << width) <= n) width++;
    int start = (1 << width) - (k - 1);
    unsigned long long* know = (unsigned long long*)calloc((size_t)n * words, 8);
    unsigned long long* planes = (unsigned long long*)calloc((size_t)words * width, 8);
    unsigned long long* waiting = (unsigned long long*)malloc((size_t)words * 8);
    for (int i = 0; i < n; i++) know[(size_t)i * words + i / 64] |= 1ULL << (i % 64);
    for (int w = 0; w < words; w++) {
        waiting[w] = ~0ULL;
        for (int p = 0; p < width; p++)
            if (start >> p & 1) planes[(size_t)w * width + p] = ~0ULL;
    }
    for (int j = 0; j < m; j++) {
        unsigned long long* u = know + (size_t)(a[j] - 1) * words;
        unsigned long long* v = know + (size_t)(b[j] - 1) * words;
        for (int w = 0; w < words; w++) {
            unsigned long long both = u[w] | v[w];
            unsigned long long fresh[2] = {both ^ u[w], both ^ v[w]};
            u[w] = both;
            v[w] = both;
            unsigned long long* plane = planes + (size_t)w * width;
            for (int side = 0; side < 2; side++) {
                unsigned long long carry = fresh[side];
                for (int p = 0; carry && p < width; p++) {
                    unsigned long long old = plane[p];
                    plane[p] = old ^ carry;
                    carry &= old;
                }
                unsigned long long done = carry & waiting[w];
                waiting[w] ^= done;
                while (done) {
                    answer[w * 64 + __builtin_ctzll(done)] = j + 1;
                    done &= done - 1;
                }
            }
        }
    }
    free(know);
    free(planes);
    free(waiting);
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d", &a[j], &b[j]);
    enough_at(n, k, m, a, b, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    free(a);
    free(b);
    free(answer);
    return 0;
}
