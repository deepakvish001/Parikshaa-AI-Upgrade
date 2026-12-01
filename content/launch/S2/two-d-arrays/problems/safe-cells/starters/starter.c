#include <stdio.h>

static char g[500][502];
static char result[500][502];

/* The 4 neighbours: up, down, left, right. */
static const int dr[4] = {-1, 1, 0, 0};
static const int dc[4] = {0, 0, -1, 1};

/* Fill result: every '.' of g becomes the number of mines among its 4 neighbours, '*' stays.
   Put '\0' after the last character of each row, so puts can print it. */
void mark_counts(int n, int m) {
    /* TODO: your code here */
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int r = 0; r < n; r++) scanf("%501s", g[r]);
    mark_counts(n, m);
    for (int r = 0; r < n; r++) puts(result[r]);
    return 0;
}
