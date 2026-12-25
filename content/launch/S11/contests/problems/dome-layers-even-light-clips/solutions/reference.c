#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static unsigned long long state_of_rng = 0x9e3779b97f4a7c15ULL;
static unsigned long long next_code(void) {
    unsigned long long z = (state_of_rng += 0x9e3779b97f4a7c15ULL);
    z = (z ^ (z >> 30)) * 0xbf58476d1ce4e5b9ULL;
    z = (z ^ (z >> 27)) * 0x94d049bb133111ebULL;
    return z ^ (z >> 31);
}

static int by_value(const void* a, const void* b) {
    unsigned long long x = *(const unsigned long long*)a, y = *(const unsigned long long*)b;
    return (x > y) - (x < y);
}

long long restful_clips(int n, int m, const int* left, const int* right) {
    unsigned long long* change = (unsigned long long*)calloc(n + 2, sizeof(unsigned long long));
    unsigned long long* pictures = (unsigned long long*)calloc(n + 1, sizeof(unsigned long long));
    for (int i = 0; i < m; i++) {
        unsigned long long code = next_code();
        change[left[i]] ^= code;
        change[right[i] + 1] ^= code;
    }
    unsigned long long on = 0;
    for (int t = 1; t <= n; t++) {
        on ^= change[t];
        pictures[t] = pictures[t - 1] ^ on;
    }
    qsort(pictures, n + 1, sizeof(unsigned long long), by_value);
    long long total = 0, run = 0;
    for (int i = 0; i <= n; i++) {
        run = i > 0 && pictures[i] == pictures[i - 1] ? run + 1 : 0;
        total += run;
    }
    free(change);
    free(pictures);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* left = (int*)malloc(m * sizeof(int));
    int* right = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &left[i], &right[i]);
    printf("%lld\n", restful_clips(n, m, left, right));
    free(left);
    free(right);
    return 0;
}
