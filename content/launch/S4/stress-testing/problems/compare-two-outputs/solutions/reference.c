#include <stdio.h>
#include <string.h>

/* Lines have at most 60 characters; the buffers leave room for the newline. */
static char brute[10001][128], fast[10001][128];
static char line[128];

/* Reads 1 line without its newline, then removes the spaces at the END only. */
static void read_clean(char *dst) {
    if (!fgets(dst, 128, stdin)) dst[0] = '\0';
    size_t n = strlen(dst);
    if (n > 0 && dst[n - 1] == '\n') dst[--n] = '\0';
    while (n > 0 && dst[n - 1] == ' ') dst[--n] = '\0';
}

static void show(int has, const char *s) {
    if (has) printf("[%s]\n", s); else printf("missing\n");
}

int main(void) {
    int tests, a, b;
    read_clean(line);
    sscanf(line, "%d", &tests);
    for (int t = 1; t <= tests; t++) {
        read_clean(line);
        sscanf(line, "%d", &a);
        for (int i = 0; i < a; i++) read_clean(brute[i]);
        read_clean(line);
        sscanf(line, "%d", &b);
        for (int i = 0; i < b; i++) read_clean(fast[i]);
        int rows = a > b ? a : b;
        for (int j = 0; j < rows; j++) {
            int hx = j < a, hy = j < b;
            if (hx != hy || strcmp(brute[j], fast[j]) != 0) {
                printf("DIFF test %d line %d\n", t, j + 1);
                printf("brute: "); show(hx, brute[j]);
                printf("fast: "); show(hy, fast[j]);
                return 0;
            }
        }
    }
    printf("ALL MATCH\n");
    return 0;
}
