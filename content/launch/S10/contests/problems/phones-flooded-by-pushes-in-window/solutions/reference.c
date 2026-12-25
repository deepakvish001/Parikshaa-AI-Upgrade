#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int phone, at; } Push;

static int by_phone(const void* x, const void* y) {
    const Push* a = (const Push*)x;
    const Push* b = (const Push*)y;
    if (a->phone != b->phone) return a->phone < b->phone ? -1 : 1;
    return a->at - b->at;
}
/* query j is l[j]..r[j]; write its answer to answer[j]. */
void flooded_phones(int n, int k, int d, const int* times, const int* phones, int q, const int* l, const int* r, int* answer) {
    Push* order = (Push*)malloc(n * sizeof(Push));
    for (int i = 0; i < n; i++) {
        order[i].phone = phones[i];
        order[i].at = i + 1;
    }
    qsort(order, n, sizeof(Push), by_phone);
    int* start = (int*)calloc(n + 1, sizeof(int));
    int* id = (int*)calloc(n + 1, sizeof(int));
    int first = 0, phone_id = 0;
    for (int i = 0; i < n; i++) {
        if (order[i].phone != order[first].phone) {
            first = i;
            phone_id++;
        }
        id[order[i].at] = phone_id;
        if (i - first + 1 >= k) start[order[i].at] = order[i - k + 1].at;
    }
    int* tree = (int*)calloc(n + 1, sizeof(int));
    int* mark = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int j = 0; j < q; j++) {
        next[j] = head[r[j]];
        head[r[j]] = j;
    }
    int marked = 0;
    for (int at = 1; at <= n; at++) {
        int s = start[at];
        if (s && times[at - 1] - times[s - 1] <= d) {
            int p = id[at];
            if (mark[p]) {
                for (int i = mark[p]; i <= n; i += i & -i) tree[i]--;
            } else {
                marked++;
            }
            mark[p] = s;
            for (int i = s; i <= n; i += i & -i) tree[i]++;
        }
        for (int j = head[at]; j >= 0; j = next[j]) {
            int below = 0;
            for (int i = l[j] - 1; i > 0; i &= i - 1) below += tree[i];
            answer[j] = marked - below;
        }
    }
    free(order);
    free(start);
    free(id);
    free(tree);
    free(mark);
    free(head);
    free(next);
}

int main(void) {
    int n, q, k, d;
    if (scanf("%d %d %d %d", &n, &q, &k, &d) != 4) return 0;
    int* times = (int*)malloc(n * sizeof(int));
    int* phones = (int*)malloc(n * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &times[i], &phones[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &l[j], &r[j]);
    flooded_phones(n, k, d, times, phones, q, l, r, answer);
    for (int j = 0; j < q; j++) printf("%d\n", answer[j]);
    free(times);
    free(phones);
    free(l);
    free(r);
    free(answer);
    return 0;
}
