#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_name(const void* x, const void* y) {
    return strcmp((const char*)x, (const char*)y);
}

/* Writes the names that are inside into out, in order, and returns how many. */
int still_inside(int n, char (*names)[11], char (*out)[11]) {
    qsort(names, n, sizeof(names[0]), by_name);
    int found = 0;
    for (int i = 0, j = 0; i < n; i = j) {
        while (j < n && strcmp(names[i], names[j]) == 0) j++;
        if ((j - i) % 2 == 1) strcpy(out[found++], names[i]);
    }
    return found;
}

int main(void) {
    static char names[100000][11], out[100000][11];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%10s", names[i]);
    int found = still_inside(n, names, out);
    printf("%d\n", found);
    for (int i = 0; i < found; i++) printf("%s%s", i ? " " : "", out[i]);
    if (found) printf("\n");
    return 0;
}
