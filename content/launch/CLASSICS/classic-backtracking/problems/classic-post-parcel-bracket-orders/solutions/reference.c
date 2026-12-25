#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void build(int n, int d, int opened, int closed, char* path, char records[][61], int* total) {
    if (closed == n) {
        path[2 * n] = '\0';
        strcpy(records[(*total)++], path);
        return;
    }
    if (opened < n && opened - closed < d) {
        path[opened + closed] = '(';
        build(n, d, opened + 1, closed, path, records, total);
    }
    if (closed < opened) {
        path[opened + closed] = ')';
        build(n, d, opened, closed + 1, path, records, total);
    }
}

/* Writes all balanced strings of n pairs with depth at most d into records, in dictionary order; returns how many. */
int bracket_orders(int n, int d, char records[][61]) {
    char path[61];
    int total = 0;
    build(n, d, 0, 0, path, records, &total);
    return total;
}

int main(void) {
    static char records[20005][61];
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int total = bracket_orders(n, d, records);
    for (int i = 0; i < total; i++) puts(records[i]);
    return 0;
}
