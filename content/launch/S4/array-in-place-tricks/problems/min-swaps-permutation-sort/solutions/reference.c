#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *p = malloc(sizeof(int) * (size_t)n);   /* p[i]: token of the passenger at position i + 1 */
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    /* A negative p[i] means "this passenger is already in a cycle we walked" (the sign is the mark). */
    int cycles = 0;
    for (int i = 0; i < n; i++) {
        if (p[i] < 0) continue;
        int j = i;
        while (p[j] > 0) {
            int nxt = p[j] - 1;   /* the 0-based position where this passenger belongs */
            p[j] = -p[j];
            j = nxt;
        }
        cycles++;
    }
    printf("%d\n", n - cycles);
    free(p);
    return 0;
}
