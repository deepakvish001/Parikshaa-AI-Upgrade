#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[13];
    int tickets;
    int place;
} Stop;

static int nxt[240005][26];
static int owner[240005];

static int better_first(const void* a, const void* b) {
    const Stop* x = a;
    const Stop* y = b;
    if (x->tickets != y->tickets) return y->tickets - x->tickets;
    return strcmp(x->name, y->name);
}

/* Write into answer[i] the letters needed for names[i], or -1. */
void letters_needed(int n, char (*names)[13], const int* tickets, int* answer) {
    Stop* stops = (Stop*)malloc(n * sizeof(Stop));
    for (int i = 0; i < n; i++) {
        strcpy(stops[i].name, names[i]);
        stops[i].tickets = tickets[i];
        stops[i].place = i;
    }
    qsort(stops, n, sizeof(Stop), better_first);
    int used = 1;
    owner[0] = stops[0].place;
    for (int k = 0; k < n; k++) {
        int node = 0;
        for (const char* p = stops[k].name; *p; p++) {
            int c = *p - 'a';
            if (nxt[node][c] == 0) {
                owner[used] = stops[k].place;
                nxt[node][c] = used++;
            }
            node = nxt[node][c];
        }
    }
    for (int i = 0; i < n; i++) {
        int node = 0, typed = 0;
        while (owner[node] != i && names[i][typed]) {
            node = nxt[node][names[i][typed] - 'a'];
            typed++;
        }
        answer[i] = owner[node] == i ? typed : -1;
    }
    free(stops);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char (*names)[13] = malloc(n * sizeof *names);
    int* tickets = (int*)malloc(n * sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%12s %d", names[i], &tickets[i]);
    letters_needed(n, names, tickets, answer);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", answer[i]);
    printf("\n");
    return 0;
}
