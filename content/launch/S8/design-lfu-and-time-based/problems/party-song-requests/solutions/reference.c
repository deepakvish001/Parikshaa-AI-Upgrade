#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define IDS 100001
#define LEVELS 50005
typedef struct {
    int waiting[IDS];
    int *pile[LEVELS];
    int len[LEVELS], cap[LEVELS];
    int top;
} Queue;

Queue* queue_new(void) {
    return (Queue*)calloc(1, sizeof(Queue));
}

int request(Queue* s, int song) {
    int c = ++s->waiting[song];
    if (s->len[c] == s->cap[c]) {
        s->cap[c] = s->cap[c] ? 2 * s->cap[c] : 4;
        s->pile[c] = (int*)realloc(s->pile[c], s->cap[c] * sizeof(int));
    }
    s->pile[c][s->len[c]++] = song;
    if (c > s->top) s->top = c;
    return c;
}

int play_next(Queue* s) {
    if (s->top == 0) return -1;
    int song = s->pile[s->top][--s->len[s->top]];
    s->waiting[song]--;
    if (s->len[s->top] == 0) s->top--;
    return song;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    Queue* queue = queue_new();
    while (q--) {
        char op;
        int song;
        if (scanf(" %c", &op) != 1) break;
        if (op == 'P') printf("%d\n", play_next(queue));
        else if (scanf("%d", &song) == 1) printf("%d\n", request(queue, song));
    }
    return 0;
}
