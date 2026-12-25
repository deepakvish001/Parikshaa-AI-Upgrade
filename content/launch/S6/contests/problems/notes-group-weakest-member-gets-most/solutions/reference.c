#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long support;
    int student;
} Entry;
static void heap_push(Entry* heap, int* count, Entry e) {
    int i = (*count)++;
    while (i > 0 && heap[(i - 1) / 2].support > e.support) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = e;
}
static Entry heap_pop(Entry* heap, int* count) {
    Entry top = heap[0];
    Entry last = heap[--(*count)];
    int i = 0;
    while (2 * i + 1 < *count) {
        int c = 2 * i + 1;
        if (c + 1 < *count && heap[c + 1].support < heap[c].support) c++;
        if (heap[c].support >= last.support) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}
/* pair i joins students a[i] and b[i] with w[i] pages (i = 0..m-1). Returns the strength, writes the students. */
long long best_group(int n, int m, const int* a, const int* b, const int* w, int* students) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    long long* support = (long long*)calloc(n + 1, sizeof(long long));
    char* gone = (char*)calloc(n + 1, 1);
    Entry* heap = (Entry*)malloc((n + 2 * m + 1) * sizeof(Entry));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        next[2 * i] = head[a[i]];
        head[a[i]] = 2 * i;
        next[2 * i + 1] = head[b[i]];
        head[b[i]] = 2 * i + 1;
        support[a[i]] += w[i];
        support[b[i]] += w[i];
    }
    int count = 0;
    for (int i = 1; i <= n; i++) heap_push(heap, &count, (Entry){support[i], i});
    long long best = -1;
    int left = n;
    *students = 0;
    while (left) {
        Entry e = heap_pop(heap, &count);
        int u = e.student;
        if (gone[u] || e.support != support[u]) continue;
        if (e.support > best) {
            best = e.support;
            *students = left;
        }
        gone[u] = 1;
        left--;
        for (int at = head[u]; at >= 0; at = next[at]) {
            int i = at / 2;
            int v = at % 2 == 0 ? b[i] : a[i];
            if (gone[v]) continue;
            support[v] -= w[i];
            heap_push(heap, &count, (Entry){support[v], v});
        }
    }
    free(head);
    free(next);
    free(support);
    free(gone);
    free(heap);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)calloc(m + 1, sizeof(int));
    int* b = (int*)calloc(m + 1, sizeof(int));
    int* w = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    int students;
    long long best = best_group(n, m, a, b, w, &students);
    printf("%lld %d\n", best, students);
    free(a);
    free(b);
    free(w);
    return 0;
}
