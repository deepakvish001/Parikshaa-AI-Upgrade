#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long length;
    int office;
} Item;

static void push_item(Item* heap, int* count, long long length, int office) {
    int i = (*count)++;
    while (i > 0 && heap[(i - 1) / 2].length > length) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].length = length;
    heap[i].office = office;
}

static Item pop_item(Item* heap, int* count) {
    Item top = heap[0], last = heap[--(*count)];
    int i = 0;
    while (2 * i + 1 < *count) {
        int child = 2 * i + 1;
        if (child + 1 < *count && heap[child + 1].length < heap[child].length) child++;
        if (heap[child].length >= last.length) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = last;
    return top;
}

/* Road i joins u[i] and v[i] and has length w[i]. Returns the second best length, or -1. */
long long second_route(int n, int m, const int* u, const int* v, const int* w) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* link = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* len = (int*)malloc((2 * m + 1) * sizeof(int));
    long long* first = (long long*)malloc((n + 1) * sizeof(long long));
    long long* second = (long long*)malloc((n + 1) * sizeof(long long));
    Item* heap = (Item*)malloc((4 * m + 5) * sizeof(Item));
    const long long far = 1LL << 62;
    int edges = 0, count = 0;
    for (int i = 0; i <= n; i++) {
        head[i] = -1;
        first[i] = second[i] = far;
    }
    for (int i = 0; i < m; i++) {
        to[edges] = v[i]; len[edges] = w[i]; link[edges] = head[u[i]]; head[u[i]] = edges++;
        to[edges] = u[i]; len[edges] = w[i]; link[edges] = head[v[i]]; head[v[i]] = edges++;
    }
    first[1] = 0;
    push_item(heap, &count, 0, 1);
    while (count > 0) {
        Item top = pop_item(heap, &count);
        if (top.length > second[top.office]) continue;
        for (int e = head[top.office]; e >= 0; e = link[e]) {
            int nxt = to[e];
            long long total = top.length + len[e];
            if (total < first[nxt]) {
                second[nxt] = first[nxt];
                first[nxt] = total;
                push_item(heap, &count, total, nxt);
            } else if (first[nxt] < total && total < second[nxt]) {
                second[nxt] = total;
                push_item(heap, &count, total, nxt);
            }
        }
    }
    long long answer = second[n] < far ? second[n] : -1;
    free(head); free(link); free(to); free(len); free(first); free(second); free(heap);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", second_route(n, m, u, v, w));
    free(u); free(v); free(w);
    return 0;
}
