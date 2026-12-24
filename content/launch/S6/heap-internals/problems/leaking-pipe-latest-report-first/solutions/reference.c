#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int severity; int pipe; } Item;
static int before(Item a, Item b) { return a.severity != b.severity ? a.severity > b.severity : a.pipe < b.pipe; }
static Item take_top(Item* heap, int* size) {
    Item top = heap[0], last = heap[--*size];
    int i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && before(heap[c + 1], heap[c])) c++;
        if (!before(heap[c], last)) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}
static int now[100001];
/* Writes into fixed the pipe fixed at every message with p = 0 and returns how many answers there are. */
int fix_order(const int* p, const int* s, int q, int* fixed) {
    Item* heap = (Item*)malloc(q * sizeof(Item));
    int size = 0, answers = 0;
    for (int e = 0; e < q; e++) {
        if (p[e] > 0) {
            Item item = {s[e], p[e]};
            int i = size++;
            while (i > 0 && before(item, heap[(i - 1) / 2])) {
                heap[i] = heap[(i - 1) / 2];
                i = (i - 1) / 2;
            }
            heap[i] = item;
            now[p[e]] = s[e];
            continue;
        }
        while (size > 0 && now[heap[0].pipe] != heap[0].severity) take_top(heap, &size);
        int pipe = size > 0 ? take_top(heap, &size).pipe : 0;
        now[pipe] = 0;
        fixed[answers++] = pipe;
    }
    free(heap);
    return answers;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* p = (int*)malloc(q * sizeof(int));
    int* s = (int*)malloc(q * sizeof(int));
    int* fixed = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &p[i], &s[i]);
    int answers = fix_order(p, s, q, fixed);
    for (int i = 0; i < answers; i++) printf("%d ", fixed[i]);
    printf("\n");
    free(p);
    free(s);
    free(fixed);
    return 0;
}
