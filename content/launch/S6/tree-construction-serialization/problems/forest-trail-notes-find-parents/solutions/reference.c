#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the parent of spot i+1 into parent[i] and returns the number of spots. */
int spot_parents(int m, const int* notes, int* parent) {
    int* waiting = (int*)malloc((m + 2) * sizeof(int));
    int top = 1, spot = 0;
    waiting[0] = 0;
    for (int i = 0; i < m; i++) {
        int owner = waiting[--top];
        if (notes[i] == 1) {
            parent[spot++] = owner;
            waiting[top++] = spot;
            waiting[top++] = spot;
        }
    }
    free(waiting);
    return spot;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* notes = (int*)malloc(m * sizeof(int));
    int* parent = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &notes[i]);
    int n = spot_parents(m, notes, parent);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", parent[i]);
    printf("\n");
    free(notes);
    free(parent);
    return 0;
}
