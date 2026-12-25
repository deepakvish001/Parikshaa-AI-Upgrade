#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the cards of all n rooms after k Sundays into result. */
void cards_after(int n, const int* cards, const int* closed, long long k, int* result) {
    int* rooms = (int*)malloc(n * sizeof(int));
    int m = 0;
    for (int i = 0; i < n; i++) {
        result[i] = cards[i];
        if (closed[i] == 0) rooms[m++] = i;
    }
    for (int i = 0; i < m; i++) result[rooms[(i + k) % m]] = cards[rooms[i]];
    free(rooms);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* cards = (int*)malloc(n * sizeof(int));
    int* closed = (int*)malloc(n * sizeof(int));
    int* result = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &cards[i]);
    for (int i = 0; i < n; i++) scanf("%d", &closed[i]);
    cards_after(n, cards, closed, k, result);
    for (int i = 0; i < n; i++) printf("%d%c", result[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
