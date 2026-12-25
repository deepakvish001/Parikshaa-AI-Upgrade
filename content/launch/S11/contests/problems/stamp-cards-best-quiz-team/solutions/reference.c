#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* w has k marks, c has n card numbers. Returns the score and writes the number of teams. */
int best_teams(int n, int k, const int* w, const int* c, long long* teams) {
    int size = 1 << k;
    int* have = (int*)calloc(size, sizeof(int));
    int* value = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < n; i++) have[c[i]]++;
    for (int j = 0; j < k; j++) {
        int b = 1 << j;
        for (int s = 0; s < size; s += 2 * b)
            for (int i = s; i < s + b; i++) have[i] += have[i + b];
        for (int i = 0; i < b; i++) value[i + b] = value[i] + w[j];
    }
    int best = 0;
    long long many = 0;
    for (int m = 0; m < size; m++) {
        if (have[m] < 2) continue;
        if (value[m] > best) {
            best = value[m];
            many = 0;
        }
        if (value[m] == best) many += (long long)have[m] * (have[m] - 1) / 2;
    }
    free(have);
    free(value);
    *teams = many;
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* w = (int*)malloc(k * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &w[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    long long teams;
    int score = best_teams(n, k, w, c, &teams);
    printf("%d %lld\n", score, teams);
    free(w);
    free(c);
    return 0;
}
