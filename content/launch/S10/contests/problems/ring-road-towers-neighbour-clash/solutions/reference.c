#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* c[i] is the channel of tower i + 1; the last tower is next to the first. */
int min_retunes(const int* c, int n) {
    int start = -1;
    for (int i = 0; i < n; i++) {
        if (c[i] != c[(i + n - 1) % n]) {
            start = i;
            break;
        }
    }
    if (start < 0) return n == 1 ? 0 : (n + 1) / 2;
    int total = 0, length = 0;
    for (int k = 0; k < n; k++) {
        int i = (start + k) % n;
        length++;
        if (c[(i + 1) % n] != c[i]) {
            total += length / 2;
            length = 0;
        }
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* c = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%d\n", min_retunes(c, n));
    free(c);
    return 0;
}
