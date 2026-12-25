#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[24];
    int calls, at;
} Friend;

static int by_rank(const void* x, const void* y) {
    const Friend* a = (const Friend*)x;
    const Friend* b = (const Friend*)y;
    if (a->calls != b->calls) return a->calls > b->calls ? -1 : 1;
    return strcmp(a->name, b->name);
}

static int child[400005][26];
static int count_at[400005];
/* Writes the fewest taps for friend i into taps[i]. */
void fewest_taps(int n, char names[][24], const int* calls, int* taps) {
    Friend* order = (Friend*)malloc(n * sizeof(Friend));
    for (int i = 0; i < n; i++) {
        strcpy(order[i].name, names[i]);
        order[i].calls = calls[i];
        order[i].at = i;
    }
    qsort(order, n, sizeof(Friend), by_rank);
    int nodes = 1;
    for (int k = 0; k < n; k++) {
        const char* name = order[k].name;
        int best = (int)strlen(name) + 1, node = 0;
        for (int j = 0; name[j]; j++) {
            int c = name[j] - 'a';
            if (!child[node][c]) child[node][c] = nodes++;
            node = child[node][c];
            int place = ++count_at[node];
            if (place <= 3 && j + 1 + place < best) best = j + 1 + place;
        }
        taps[order[k].at] = best;
    }
    free(order);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char (*names)[24] = malloc(n * sizeof *names);
    int* calls = (int*)malloc(n * sizeof(int));
    int* taps = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%23s %d", names[i], &calls[i]);
    fewest_taps(n, names, calls, taps);
    for (int i = 0; i < n; i++) printf("%d ", taps[i]);
    printf("\n");
    free(names);
    free(calls);
    free(taps);
    return 0;
}
