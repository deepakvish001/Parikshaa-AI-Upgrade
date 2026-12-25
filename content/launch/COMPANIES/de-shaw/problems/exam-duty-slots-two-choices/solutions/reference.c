#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *A, *B;
static long long* W;
static long long pay(int i, int slot) {
    return slot == B[i] && A[i] != B[i] ? W[i] : 0;
}
/* Teacher i may take slot A[i] for free or B[i] for W[i]. Returns the smallest total, or -1. */
long long cheapest_duty(int n, int m) {
    int* head = (int*)malloc((m + 1) * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* card = (int*)malloc(2 * n * sizeof(int));
    for (int s = 0; s <= m; s++) head[s] = -1;
    int size = 0;
    for (int i = 0; i < n; i++) {
        card[size] = i; next[size] = head[A[i]]; head[A[i]] = size++;
        if (B[i] != A[i]) { card[size] = i; next[size] = head[B[i]]; head[B[i]] = size++; }
    }
    char* seen = (char*)calloc(m + 1, 1);
    char* used = (char*)calloc(n, 1);
    long long* cost = (long long*)calloc(m + 1, sizeof(long long));
    int* order = (int*)malloc((m + 1) * sizeof(int));
    int* up = (int*)malloc((m + 1) * sizeof(int));
    int* via = (int*)malloc((m + 1) * sizeof(int));
    long long total = 0;
    for (int first = 1; first <= m; first++) {
        if (seen[first]) continue;
        seen[first] = 1;
        order[0] = first;
        int count = 1, extra = -1;
        long long start = 0;
        for (int at = 0; at < count; at++) {
            int slot = order[at];
            for (int e = head[slot]; e >= 0; e = next[e]) {
                int i = card[e];
                if (used[i]) continue;
                used[i] = 1;
                int other = A[i] + B[i] - slot;
                if (!seen[other]) {
                    seen[other] = 1;
                    order[count++] = other;
                    up[other] = slot;
                    via[other] = i;
                    start += pay(i, other);
                } else if (extra < 0) extra = i;
                else return -1;
            }
        }
        cost[first] = start;
        for (int k = 1; k < count; k++) {
            int down = order[k], i = via[down];
            cost[down] = cost[up[down]] - pay(i, down) + pay(i, up[down]);
        }
        long long best = cost[first];
        if (extra < 0) {
            for (int k = 0; k < count; k++) if (cost[order[k]] < best) best = cost[order[k]];
        } else {
            long long x = cost[A[extra]] + pay(extra, A[extra]);
            long long y = cost[B[extra]] + pay(extra, B[extra]);
            best = x < y ? x : y;
        }
        total += best;
    }
    return total;
}
int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    A = (int*)malloc(n * sizeof(int));
    B = (int*)malloc(n * sizeof(int));
    W = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d %lld", &A[i], &B[i], &W[i]);
    printf("%lld\n", cheapest_duty(n, m));
    return 0;
}
