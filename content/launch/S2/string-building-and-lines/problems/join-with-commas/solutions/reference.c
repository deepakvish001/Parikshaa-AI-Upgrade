#include <stdio.h>

static int values[100000];
static char r[1000000];

/* Put ", " before every value except the first one, so nothing comes after the last. */
void join_with_commas(const int *v, int n, char *res) {
    int len = 0;
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            res[len++] = ',';
            res[len++] = ' ';
        }
        len += sprintf(res + len, "%d", v[i]);
    }
    res[len] = '\0';
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &values[i]);
    join_with_commas(values, n, r);
    fputs(r, stdout);
    putchar('\n');
    return 0;
}
