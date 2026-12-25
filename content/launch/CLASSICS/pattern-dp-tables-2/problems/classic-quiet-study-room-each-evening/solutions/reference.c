#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* noise[i * m + j] is the noise of room j on evening i. Return the smallest total. */
long long least_noise(int n, int m, const int* noise) {
    long long best = 0, second = 0;
    int room = -1;
    for (int i = 0; i < n; i++) {
        long long low = 1LL << 62, low2 = 1LL << 62;
        int at = -1;
        for (int j = 0; j < m; j++) {
            long long total = noise[(long long)i * m + j] + (j == room ? second : best);
            if (total < low) {
                low2 = low;
                low = total;
                at = j;
            } else if (total < low2) {
                low2 = total;
            }
        }
        best = low;
        second = low2;
        room = at;
    }
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* noise = (int*)malloc(sizeof(int) * n * m);
    for (int i = 0; i < n * m; i++)
        if (scanf("%d", &noise[i]) != 1) return 0;
    printf("%lld\n", least_noise(n, m, noise));
    free(noise);
    return 0;
}
