#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int u, i; } Waiting;
static int more_urgent(const void* x, const void* y) {
    const Waiting* a = x;
    const Waiting* b = y;
    if (a->u != b->u) return b->u - a->u;
    return a->i - b->i;
}

/* u[i] is the urgency of patient i + 1. Write the patient numbers in call order into order. */
void call_order(int k, int n, const int* u, int* order) {
    Waiting* sorted = (Waiting*)malloc(n * sizeof(Waiting));
    for (int i = 0; i < n; i++) { sorted[i].u = u[i]; sorted[i].i = i; }
    qsort(sorted, n, sizeof(Waiting), more_urgent);
    char* called = (char*)calloc(n, 1);
    int first = 0, top = 0;
    for (int t = 0; t < n; t++) {
        while (called[first]) first++;
        int who;
        if (t - first >= k) {
            who = first;
        } else {
            while (called[sorted[top].i]) top++;
            who = sorted[top].i;
        }
        called[who] = 1;
        order[t] = who + 1;
    }
    free(sorted);
    free(called);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &u[i]);
    call_order(k, n, u, order);
    for (int i = 0; i < n; i++) printf("%d ", order[i]);
    printf("\n");
    free(u);
    free(order);
    return 0;
}
