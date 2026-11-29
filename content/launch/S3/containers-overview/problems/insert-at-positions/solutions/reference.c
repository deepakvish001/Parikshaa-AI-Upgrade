#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A plain array with a size counter. To insert at index i, memmove shifts items i..size-1
   one slot right, then x goes into the gap: O(size) per insert, like vector::insert. */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int *line = malloc(sizeof(int) * (size_t)(q + 1));
    int size = 0;
    for (int k = 0; k < q; k++) {
        int p, x;
        if (scanf("%d %d", &p, &x) != 2) return 0;
        int i = p - 1;
        memmove(line + i + 1, line + i, sizeof(int) * (size_t)(size - i));
        line[i] = x;
        size++;
    }
    char *out = malloc((size_t)size * 8 + 2);
    size_t len = 0;
    for (int i = 0; i < size; i++) len += (size_t)sprintf(out + len, i + 1 < size ? "%d " : "%d\n", line[i]);
    fwrite(out, 1, len, stdout);
    free(out);
    free(line);
    return 0;
}
