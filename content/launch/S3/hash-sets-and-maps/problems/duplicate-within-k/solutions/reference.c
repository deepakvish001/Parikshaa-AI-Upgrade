#include <stdio.h>
#include <stdlib.h>

/* Pass numbers are at most 10^6, so C can use a plain array as the "last seen" map:
   last[v] = 1 + index of the most recent scan of v, or 0 if v was never seen. */
static char *buf;
static size_t pos, size;

static int next_int(void) {
    while (pos < size && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < size && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main(void) {
    size_t cap = 1 << 20;
    buf = malloc(cap);
    size_t got;
    while ((got = fread(buf + size, 1, cap - size, stdin)) > 0) {
        size += got;
        if (size == cap) {
            cap *= 2;
            buf = realloc(buf, cap);
        }
    }
    int n = next_int(), k = next_int();
    int *last = calloc(1000001, sizeof(int));
    for (int j = 0; j < n; j++) {
        int v = next_int();
        if (last[v] != 0 && j - (last[v] - 1) <= k) {
            printf("YES\n%d %d\n", last[v], j + 1);
            free(last);
            free(buf);
            return 0;
        }
        last[v] = j + 1;
    }
    printf("NO\n");
    free(last);
    free(buf);
    return 0;
}
