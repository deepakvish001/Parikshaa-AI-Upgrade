#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Waiting questions of a group form a skew heap, smallest need at the root. */
static long long* wanted;
static int* left_of;
static int* right_of;

static int meld(int a, int b) {
    int root = -1;
    int* slot = &root;
    while (a >= 0 && b >= 0) {
        if (wanted[b] < wanted[a]) {
            int swap = a;
            a = b;
            b = swap;
        }
        *slot = a;
        int next = right_of[a];
        right_of[a] = left_of[a];
        slot = &left_of[a];
        a = next;
    }
    *slot = a >= 0 ? a : b;
    return root;
}

static int find_boss(int* boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

static int by_day(const void* a, const void* b) {
    return ((const int*)a)[2] - ((const int*)b)[2];
}

/* routes holds u, v, t; question i asks for need[i] books at branch at[i]. Fills answer. */
void first_days(const int* books, int n, int (*routes)[3], int m, const int* at,
                long long* need, int q, int* answer) {
    int* boss = (int*)malloc((n + 1) * sizeof(int));
    int* heap = (int*)malloc((n + 1) * sizeof(int));
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    wanted = need;
    left_of = (int*)malloc(q * sizeof(int));
    right_of = (int*)malloc(q * sizeof(int));
    for (int i = 0; i <= n; i++) {
        boss[i] = i;
        heap[i] = -1;
        if (i > 0) total[i] = books[i - 1];
    }
    for (int i = 0; i < q; i++) {
        left_of[i] = right_of[i] = -1;
        if (need[i] <= total[at[i]]) answer[i] = 0;
        else {
            answer[i] = -1;
            heap[at[i]] = meld(heap[at[i]], i);
        }
    }
    qsort(routes, m, sizeof(routes[0]), by_day);
    for (int j = 0; j < m; j++) {
        int a = find_boss(boss, routes[j][0]), b = find_boss(boss, routes[j][1]);
        if (a == b) continue;
        boss[b] = a;
        total[a] += total[b];
        heap[a] = meld(heap[a], heap[b]);
        while (heap[a] >= 0 && need[heap[a]] <= total[a]) {
            int top = heap[a];
            answer[top] = routes[j][2];
            heap[a] = meld(left_of[top], right_of[top]);
        }
    }
    free(boss);
    free(heap);
    free(total);
    free(left_of);
    free(right_of);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* books = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &books[i]);
    int (*routes)[3] = malloc((m + 1) * sizeof(*routes));
    for (int j = 0; j < m; j++) scanf("%d %d %d", &routes[j][0], &routes[j][1], &routes[j][2]);
    int* at = (int*)malloc(q * sizeof(int));
    long long* need = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%d %lld", &at[i], &need[i]);
    int* answer = (int*)malloc(q * sizeof(int));
    first_days(books, n, routes, m, at, need, q, answer);
    for (int i = 0; i < q; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
