#include <stdio.h>
#include <stdlib.h>

/* Up to 400000 numbers: read them with getchar and manual parsing, which is faster
   than scanf. The photos that stay are copied into kept[0..size-1]; kept[size - 1] is the
   photo just before the current one. */
static int read_int(void) {
    int c = getchar();
    while (c != EOF && (c < '0' || c > '9')) c = getchar();
    int x = 0;
    while (c >= '0' && c <= '9') {
        x = x * 10 + (c - '0');
        c = getchar();
    }
    return x;
}

int main(void) {
    int n = read_int();
    int t = read_int();
    int *kept = malloc(sizeof(int) * (size_t)n);
    int size = 0;
    for (int i = 0; i < n; i++) {
        int x = read_int();
        if (x < t) continue;
        if (size > 0 && kept[size - 1] == x) continue;
        kept[size++] = x;
    }
    printf("%d\n", size);
    if (size == 0) fputs("NONE", stdout);
    for (int i = 0; i < size; i++) printf(i > 0 ? " %d" : "%d", kept[i]);
    putchar('\n');
    free(kept);
    return 0;
}
