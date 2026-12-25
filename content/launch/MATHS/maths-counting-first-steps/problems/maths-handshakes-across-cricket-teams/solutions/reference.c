#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* size holds the k team sizes, u is the number of umpires. Returns the number of handshakes. */
long long handshakes(const int* size, int k, int u) {
    long long total = 0, seen = 0;
    for (int i = 0; i < k; i++) {
        total += size[i] * seen;
        seen += size[i];
    }
    return total + u * seen;
}

int main(void) {
    int k, u;
    if (scanf("%d %d", &k, &u) != 2) return 0;
    int* size = (int*)calloc(k, sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &size[i]);
    printf("%lld\n", handshakes(size, k, u));
    free(size);
    return 0;
}
