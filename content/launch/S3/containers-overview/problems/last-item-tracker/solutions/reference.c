#include <stdio.h>
#include <stdlib.h>

/* A plain array with a size counter works as a list that grows and shrinks at the end. */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int *items = malloc(sizeof(int) * (q + 1));
    char *out = malloc((size_t)q * 9 + 16);
    size_t len = 0;
    int size = 0;
    char op[8];
    for (int i = 0; i < q; i++) {
        if (scanf("%7s", op) != 1) return 0;
        if (op[0] == 'a') {
            int x;
            if (scanf("%d", &x) != 1) return 0;
            items[size++] = x;
        } else if (op[0] == 'u') {
            if (size > 0) size--;
        } else if (size == 0) {
            len += sprintf(out + len, "EMPTY\n");
        } else {
            len += sprintf(out + len, "%d\n", items[size - 1]);
        }
    }
    fwrite(out, 1, len, stdout);
    free(items);
    free(out);
    return 0;
}
