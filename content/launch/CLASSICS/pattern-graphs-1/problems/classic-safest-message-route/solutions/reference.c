#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    double chance;
    int office;
} Item;

static void push_item(Item* heap, int* size, Item item) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2].chance < item.chance) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = item;
}

static Item pop_item(Item* heap, int* size) {
    Item top = heap[0], last = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int child = 2 * i + 1;
        if (child + 1 < *size && heap[child + 1].chance > heap[child].chance) child++;
        if (heap[child].chance <= last.chance) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = last;
    return top;
}

/* path i joins u[i] and v[i] with p[i] percent. Returns the highest chance from s to t. */
double best_chance(int n, int m, const int* u, const int* v, const int* p, int s, int t) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    double* weight = (double*)malloc((2 * m + 1) * sizeof(double));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < 2 * m; i++) {
        int from = i % 2 == 0 ? u[i / 2] : v[i / 2];
        to[i] = i % 2 == 0 ? v[i / 2] : u[i / 2];
        weight[i] = p[i / 2] / 100.0;
        next[i] = head[from];
        head[from] = i;
    }
    double* best = (double*)calloc(n + 1, sizeof(double));
    Item* heap = (Item*)malloc((2 * m + 2) * sizeof(Item));
    int size = 0;
    double answer = 0.0;
    best[s] = 1.0;
    push_item(heap, &size, (Item){1.0, s});
    while (size > 0) {
        Item top = pop_item(heap, &size);
        if (top.chance < best[top.office]) continue;
        if (top.office == t) {
            answer = top.chance;
            break;
        }
        for (int e = head[top.office]; e >= 0; e = next[e]) {
            double c = top.chance * weight[e];
            if (c > best[to[e]]) {
                best[to[e]] = c;
                push_item(heap, &size, (Item){c, to[e]});
            }
        }
    }
    free(head);
    free(next);
    free(to);
    free(weight);
    free(best);
    free(heap);
    return answer;
}

int main(void) {
    int n, m, s, t;
    if (scanf("%d %d %d %d", &n, &m, &s, &t) != 4) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* p = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++)
        if (scanf("%d %d %d", &u[i], &v[i], &p[i]) != 3) return 0;
    printf("%.9f\n", best_chance(n, m, u, v, p, s, t));
    free(u);
    free(v);
    free(p);
    return 0;
}
