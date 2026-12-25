#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int heap[100005];
static int size = 0;
static const int* urgency;

static int ahead(int a, int b) {
    return urgency[a] != urgency[b] ? urgency[a] > urgency[b] : a < b;
}

static void push(int x) {
    int at = size++;
    while (at > 0 && ahead(x, heap[(at - 1) / 2])) {
        heap[at] = heap[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    heap[at] = x;
}

static int pop(void) {
    int top = heap[0], x = heap[--size], at = 0;
    while (2 * at + 1 < size) {
        int c = 2 * at + 1;
        if (c + 1 < size && ahead(heap[c + 1], heap[c])) c++;
        if (!ahead(heap[c], x)) break;
        heap[at] = heap[c];
        at = c;
    }
    heap[at] = x;
    return top;
}

long long waiting_cost(int n, const int* parent, const int* u) {
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    for (int i = n; i >= 2; i--) {
        next[i] = first[parent[i]];
        first[parent[i]] = i;
    }
    urgency = u;
    size = 0;
    push(1);
    long long today = 0, total = 0;
    while (size) {
        today++;
        int picked[2], k = 0;
        while (size && k < 2) {
            picked[k] = pop();
            total += u[picked[k]] * today;
            k++;
        }
        for (int j = 0; j < k; j++)
            for (int c = first[picked[j]]; c; c = next[c]) push(c);
    }
    free(first);
    free(next);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) if (scanf("%d", &u[i]) != 1) return 0;
    for (int i = 2; i <= n; i++) if (scanf("%d", &parent[i]) != 1) return 0;
    printf("%lld\n", waiting_cost(n, parent, u));
    free(u);
    free(parent);
    return 0;
}
