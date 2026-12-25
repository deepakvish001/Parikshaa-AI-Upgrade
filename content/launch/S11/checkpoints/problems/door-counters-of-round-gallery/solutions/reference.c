#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_nights(int n, const int* uses) {
    int used = 0, blocks = 0, odd = 0;
    for (int i = 0; i < n; i++) {
        int before = uses[(i + n - 1) % n];
        if (uses[i] > 0) {
            used++;
            if (before == 0) blocks++;
        }
        if ((uses[i] + before) % 2) odd++;
    }
    if (blocks > 1 || odd > 2) return 0;
    if (odd == 2) return 2;
    if (used == 0 || used == n) return n;
    return used + 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* uses = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &uses[i]);
    printf("%d\n", count_nights(n, uses));
    free(uses);
    return 0;
}
