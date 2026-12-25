#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int lo, hi, depth, parent, is_left;
} Part;

/* Writes the level-by-level list of screens into order. */
void restore_menu(int n, const int* saved, const int* side, int* order) {
    int* where = (int*)calloc(n + 1, sizeof(int));
    int* left_of = (int*)calloc(n + 1, sizeof(int));
    int* right_of = (int*)calloc(n + 1, sizeof(int));
    Part* parts = (Part*)malloc(sizeof(Part) * (n + 2));
    for (int k = 0; k < n; k++) where[side[k]] = k;
    int top = 0, at = 0;
    parts[top++] = (Part){0, n, 0, 0, 0};
    while (top > 0) {
        Part p = parts[--top];
        int x = saved[at++];
        int k = where[x];
        if (p.parent) {
            if (p.is_left) left_of[p.parent] = x;
            else right_of[p.parent] = x;
        }
        Part a = {p.lo, k, p.depth + 1, x, 1};
        Part b = {k + 1, p.hi, p.depth + 1, x, 0};
        if (p.depth % 2) { Part t = a; a = b; b = t; }
        if (b.lo < b.hi) parts[top++] = b;
        if (a.lo < a.hi) parts[top++] = a;
    }
    int size = 0;
    order[size++] = saved[0];
    for (int i = 0; i < size; i++) {
        int x = order[i];
        if (left_of[x]) order[size++] = left_of[x];
        if (right_of[x]) order[size++] = right_of[x];
    }
    free(where);
    free(left_of);
    free(right_of);
    free(parts);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int saved[70005], side[70005], order[70005];
    for (int i = 0; i < n; i++) scanf("%d", &saved[i]);
    for (int i = 0; i < n; i++) scanf("%d", &side[i]);
    restore_menu(n, saved, side, order);
    for (int i = 0; i < n; i++) printf("%d%c", order[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
