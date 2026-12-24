#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[11];
    int points;
    int diff;
} Row;

static int row_order(const void* p, const void* q) {
    const Row* a = (const Row*)p;
    const Row* b = (const Row*)q;
    if (a->points != b->points) return b->points - a->points;
    if (a->diff != b->diff) return b->diff - a->diff;
    return strcmp(a->name, b->name);
}

static void add_game(Row* rows, int* teams, const char* name, int mine, int other) {
    int at = 0;
    while (at < *teams && strcmp(rows[at].name, name) != 0) at++;
    if (at == *teams) {
        strcpy(rows[at].name, name);
        (*teams)++;
    }
    rows[at].points += mine > other ? 3 : (mine == other ? 1 : 0);
    rows[at].diff += mine - other;
}

/* Adds one match to the table; sort_table puts the table in order. */
void add_match(Row* rows, int* teams, const char* a, int x, const char* b, int y) {
    add_game(rows, teams, a, x, y);
    add_game(rows, teams, b, y, x);
}

void sort_table(Row* rows, int teams) {
    qsort(rows, teams, sizeof(Row), row_order);
}

int main(void) {
    static Row rows[1024];
    int n, teams = 0, x, y;
    char a[11], b[11];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%10s %d %10s %d", a, &x, b, &y) != 4) return 0;
        add_match(rows, &teams, a, x, b, y);
    }
    sort_table(rows, teams);
    for (int i = 0; i < teams; i++) printf("%s %d %d\n", rows[i].name, rows[i].points, rows[i].diff);
    return 0;
}
