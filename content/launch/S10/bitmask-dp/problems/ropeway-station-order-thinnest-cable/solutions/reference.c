#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* s[k] and c[k] are the list and size of group k. Return the value. */
int thinnest_cable(int n, int m, char (*s)[20], const int* c) {
    int size = 1 << n;
    int* inside = (int*)calloc(size, sizeof(int));
    int* best = (int*)calloc(size, sizeof(int));
    int people = 0;
    for (int k = 0; k < m; k++) {
        int mask = 0;
        for (int i = 0; i < n; i++)
            if (s[k][i] == '1') mask |= 1 << i;
        inside[mask] += c[k];
        people += c[k];
    }
    for (int i = 0; i < n; i++)
        for (int mask = 0; mask < size; mask++)
            if (mask >> i & 1) inside[mask] += inside[mask ^ 1 << i];
    for (int mask = 1; mask < size; mask++) {
        int low = people;
        for (int rest = mask; rest; rest &= rest - 1)
            if (best[mask ^ (rest & -rest)] < low) low = best[mask ^ (rest & -rest)];
        int load = people - inside[mask] - inside[size - 1 - mask];
        best[mask] = load > low ? load : low;
    }
    int answer = best[size - 1];
    free(inside);
    free(best);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char(*s)[20] = malloc(sizeof(*s) * (m + 1));
    int* c = (int*)malloc(sizeof(int) * (m + 1));
    for (int k = 0; k < m; k++) scanf("%19s %d", s[k], &c[k]);
    printf("%d\n", thinnest_cable(n, m, s, c));
    free(s);
    free(c);
    return 0;
}
