#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* cards is the row from left to right, mult[i] belongs to turn i. Return the largest total. */
long long best_score(int n, const int* cards, int m, const int* mult) {
    long long* best = (long long*)calloc(m + 1, sizeof(long long));
    for (int turn = m - 1; turn >= 0; turn--) {
        long long k = mult[turn];
        for (int left = 0; left <= turn; left++) {
            int right = n - 1 - (turn - left);
            long long a = k * cards[left] + best[left + 1];
            long long b = k * cards[right] + best[left];
            best[left] = a > b ? a : b;
        }
    }
    long long result = best[0];
    free(best);
    return result;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* cards = (int*)malloc(sizeof(int) * n);
    int* mult = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &cards[i]) != 1) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%d", &mult[i]) != 1) return 0;
    printf("%lld\n", best_score(n, cards, m, mult));
    free(cards);
    free(mult);
    return 0;
}
