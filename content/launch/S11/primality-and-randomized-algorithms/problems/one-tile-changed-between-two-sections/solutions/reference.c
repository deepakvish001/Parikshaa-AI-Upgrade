#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define TOP 100000

unsigned long long nextRandom(unsigned long long* state) {
    unsigned long long z = (*state += 0x9e3779b97f4a7c15ULL);
    z = (z ^ (z >> 30)) * 0xbf58476d1ce4e5b9ULL;
    z = (z ^ (z >> 27)) * 0x94d049bb133111ebULL;
    return z ^ (z >> 31);
}

/* queries holds a, b, len for each of the q queries; write two numbers per query into answers. */
void changed_tiles(int n, const int* colour, int q, const int* queries, long long* answers) {
    static unsigned long long weight[TOP + 1];
    unsigned long long state = (unsigned long long)time(NULL) ^ (unsigned long long)clock();
    for (int c = 0; c <= TOP; c++) weight[c] = nextRandom(&state);
    long long* one = (long long*)calloc(n + 1, sizeof(long long));
    long long* two = (long long*)calloc(n + 1, sizeof(long long));
    unsigned long long* mix = (unsigned long long*)calloc(n + 1, sizeof(unsigned long long));
    for (int i = 0; i < n; i++) {
        long long c = colour[i];
        one[i + 1] = one[i] + c;
        two[i + 1] = two[i] + c * c;
        mix[i + 1] = mix[i] + weight[c];
    }
    for (int k = 0; k < q; k++) {
        int i = queries[3 * k] - 1, j = queries[3 * k + 1] - 1, len = queries[3 * k + 2];
        unsigned long long diff = (mix[i + len] - mix[i]) - (mix[j + len] - mix[j]);
        long long d1 = (one[i + len] - one[i]) - (one[j + len] - one[j]);
        long long d2 = (two[i + len] - two[i]) - (two[j + len] - two[j]);
        long long ax = diff == 0 ? 0 : -1, ay = ax;
        if (diff != 0 && d1 != 0 && d2 % d1 == 0) {
            long long total = d2 / d1;
            long long x = (total + d1) / 2, y = (total - d1) / 2;
            if ((total + d1) % 2 == 0 && x >= 1 && x <= TOP && y >= 1 && y <= TOP && diff == weight[x] - weight[y]) {
                ax = x;
                ay = y;
            }
        }
        answers[2 * k] = ax;
        answers[2 * k + 1] = ay;
    }
    free(one);
    free(two);
    free(mix);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* colour = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &colour[i]);
    int* queries = (int*)malloc(3 * q * sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &queries[i]);
    long long* answers = (long long*)malloc(2 * q * sizeof(long long));
    changed_tiles(n, colour, q, queries, answers);
    for (int k = 0; k < q; k++) printf("%lld %lld\n", answers[2 * k], answers[2 * k + 1]);
    return 0;
}
