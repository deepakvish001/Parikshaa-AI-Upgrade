#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int busiest_row(int n, const int* parent, int* people) {
    int* row = (int*)calloc(n + 1, sizeof(int));
    int* tally = (int*)calloc(n + 1, sizeof(int));
    char* has_child = (char*)calloc(n + 1, 1);
    for (int i = 2; i <= n; i++) {
        row[i] = row[parent[i]] + 1;
        has_child[parent[i]] = 1;
    }
    for (int i = 1; i <= n; i++) {
        if (!has_child[i]) tally[row[i]]++;
    }
    int best = 0;
    for (int r = 1; r < n; r++) {
        if (tally[r] >= tally[best]) best = r;
    }
    *people = tally[best];
    free(row);
    free(tally);
    free(has_child);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) if (scanf("%d", &parent[i]) != 1) return 0;
    int people;
    int r = busiest_row(n, parent, &people);
    printf("%d %d\n", r, people);
    free(parent);
    return 0;
}
