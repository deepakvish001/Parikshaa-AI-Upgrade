#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long heap[100005];
static int heap_size = 0;

static void heap_push(long long x) {
    int i = ++heap_size;
    while (i > 1 && heap[i / 2] > x) {
        heap[i] = heap[i / 2];
        i /= 2;
    }
    heap[i] = x;
}

static long long heap_pop(void) {
    long long top = heap[1], x = heap[heap_size--];
    int i = 1;
    while (2 * i <= heap_size) {
        int c = 2 * i;
        if (c < heap_size && heap[c + 1] < heap[c]) c++;
        if (heap[c] >= x) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = x;
    return top;
}

/* Writes the serving minute of every student into answer. */
void serve_minutes(int n, const int* a, const int* h, int* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* tail = (int*)malloc((n + 1) * sizeof(int));
    int* after = (int*)malloc(n * sizeof(int));
    int* plates = (int*)calloc(n + 1, sizeof(int));
    for (int g = 0; g <= n; g++) head[g] = tail[g] = -1;
    int t = 0, i = 0;
    while (i < n || heap_size > 0) {
        if (heap_size == 0 && a[i] > t) t = a[i];
        while (i < n && a[i] <= t) {
            int g = h[i];
            after[i] = -1;
            if (head[g] < 0) {
                head[g] = tail[g] = i;
                heap_push(plates[g] * 100000LL + i);
            } else {
                after[tail[g]] = i;
                tail[g] = i;
            }
            i++;
        }
        int s = (int)(heap_pop() % 100000);
        int g = h[s];
        head[g] = after[s];
        answer[s] = t;
        plates[g]++;
        if (head[g] >= 0) heap_push(plates[g] * 100000LL + head[g]);
        t++;
    }
    free(head);
    free(tail);
    free(after);
    free(plates);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* h = (int*)malloc(n * sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &h[i]);
    serve_minutes(n, a, h, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    free(a);
    free(h);
    free(answer);
    return 0;
}
