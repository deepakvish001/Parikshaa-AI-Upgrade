#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[11];
    int qty;
    int first;
} Line;

static int by_name(const void* x, const void* y) {
    const Line* a = x;
    const Line* b = y;
    int c = strcmp(a->name, b->name);
    return c ? c : a->first - b->first;
}

static int by_first(const void* x, const void* y) {
    return ((const Line*)x)->first - ((const Line*)y)->first;
}

/* Rewrites lines as the clean bill and returns the number of its rows. */
int clean_bill(int n, Line* lines) {
    for (int i = 0; i < n; i++) {
        for (char* p = lines[i].name; *p; p++) {
            if (*p >= 'A' && *p <= 'Z') *p = *p - 'A' + 'a';
        }
    }
    qsort(lines, n, sizeof(Line), by_name);
    int rows = 0;
    for (int i = 0, j = 0; i < n; i = j) {
        int total = 0;
        while (j < n && strcmp(lines[i].name, lines[j].name) == 0) total += lines[j++].qty;
        if (total > 0) {
            lines[rows] = lines[i];
            lines[rows++].qty = total;
        }
    }
    qsort(lines, rows, sizeof(Line), by_first);
    return rows;
}

int main(void) {
    static Line lines[100000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%10s %d", lines[i].name, &lines[i].qty) != 2) return 0;
        lines[i].first = i;
    }
    int rows = clean_bill(n, lines);
    printf("%d\n", rows);
    for (int i = 0; i < rows; i++) printf("%s %d\n", lines[i].name, lines[i].qty);
    return 0;
}
