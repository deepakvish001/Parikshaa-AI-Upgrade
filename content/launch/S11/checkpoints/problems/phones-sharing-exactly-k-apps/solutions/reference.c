#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* phones[i] is the app set of phone i as a bit mask. Writes one count for each phone into answer. */
void shared_exactly(int n, int m, int k, const int* phones, long long* answer) {
    int size = 1 << m;
    long long* table = calloc(size, sizeof(long long));
    for (int i = 0; i < n; i++) table[phones[i]]++;
    for (int j = 0; j < m; j++)
        for (int s = 0; s < size; s++)
            if (!(s >> j & 1)) table[s] += table[s | 1 << j];
    long long choose[20][20] = {{0}};
    for (int a = 0; a <= m; a++) {
        choose[a][0] = 1;
        for (int b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
    }
    for (int s = 0; s < size; s++) {
        int c = __builtin_popcount(s);
        table[s] *= c >= k ? ((c - k) % 2 ? -choose[c][k] : choose[c][k]) : 0;
    }
    for (int j = 0; j < m; j++)
        for (int s = 0; s < size; s++)
            if (s >> j & 1) table[s] += table[s ^ 1 << j];
    for (int i = 0; i < n; i++) answer[i] = table[phones[i]] - (__builtin_popcount(phones[i]) == k);
    free(table);
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* phones = calloc(n, sizeof(int));
    long long* answer = calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &phones[i]);
    shared_exactly(n, m, k, phones, answer);
    for (int i = 0; i < n; i++) printf("%lld ", answer[i]);
    printf("\n");
    free(phones); free(answer);
    return 0;
}
