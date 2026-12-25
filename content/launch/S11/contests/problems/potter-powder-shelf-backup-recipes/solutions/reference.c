#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of safe non-empty shelves. */
int count_shelves(int m, int n, const int* cards) {
    int size = 1 << m;
    int* once = (int*)calloc(size, sizeof(int));
    int* twice = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < n; i++) {
        twice[cards[i]] |= once[cards[i]];
        once[cards[i]] = cards[i];
    }
    for (int bit = 0; bit < m; bit++) {
        int step = 1 << bit;
        for (int s = 0; s < size; s++) {
            if (!(s & step)) continue;
            int t = s ^ step;
            twice[s] |= twice[t] | (once[s] & once[t]);
            once[s] |= once[t];
        }
    }
    int total = 0;
    for (int s = 1; s < size; s++) total += twice[s] == s;
    free(once);
    free(twice);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* cards = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &cards[i]);
    printf("%d\n", count_shelves(m, n, cards));
    free(cards);
    return 0;
}
