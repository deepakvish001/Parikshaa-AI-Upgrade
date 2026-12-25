#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long *total, *first, *second;
static int* who;

static long long smaller(long long a, long long b) { return a < b ? a : b; }

static long long through(long long waiting, long long deeper, long long cap) {
    if (waiting > cap) return waiting - cap;
    return smaller(deeper, cap - waiting);
}

static void offer(int v, int child, long long gain) {
    if (gain > first[v]) {
        second[v] = first[v];
        first[v] = gain;
        who[v] = child;
    } else if (gain > second[v]) {
        second[v] = gain;
    }
}

/* lanes holds n - 1 triples u, v, c; answer[h] gets the best total for hub h + 1. */
void best_arrivals(int n, const int* a, const int* lanes, long long* answer) {
    int* head = (int*)malloc(n * sizeof(int));
    int* link = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* cost = (int*)malloc(2 * n * sizeof(int));
    for (int v = 0; v < n; v++) head[v] = -1;
    int edges = 0;
    for (int k = 0; k + 1 < n; k++)
        for (int side = 0; side < 2; side++) {
            int from = lanes[3 * k + side] - 1;
            to[edges] = lanes[3 * k + 1 - side] - 1;
            cost[edges] = lanes[3 * k + 2];
            link[edges] = head[from];
            head[from] = edges++;
        }
    int* parent = (int*)calloc(n, sizeof(int));
    int* room = (int*)calloc(n, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    parent[0] = -1;
    int size = 1;
    for (int k = 0; k < size; k++) {
        int v = order[k];
        for (int e = head[v]; e >= 0; e = link[e])
            if (to[e] != parent[v]) {
                parent[to[e]] = v;
                room[to[e]] = cost[e];
                order[size++] = to[e];
            }
    }
    total = (long long*)calloc(n, sizeof(long long));
    first = (long long*)calloc(n, sizeof(long long));
    second = (long long*)calloc(n, sizeof(long long));
    who = (int*)malloc(n * sizeof(int));
    for (int v = 0; v < n; v++) {
        total[v] = a[v];
        who[v] = -1;
    }
    for (int k = n - 1; k > 0; k--) {
        int v = order[k], p = parent[v];
        total[p] += smaller(total[v], room[v]);
        offer(p, v, through(total[v], first[v], room[v]));
    }
    for (int k = 1; k < n; k++) {
        int v = order[k], p = parent[v];
        long long cap = room[v];
        long long behind = total[p] - smaller(total[v], cap);
        long long other = who[p] == v ? second[p] : first[p];
        total[v] += smaller(behind, cap);
        offer(v, p, through(behind, other, cap));
    }
    for (int v = 0; v < n; v++) answer[v] = total[v] + first[v];
    free(head);
    free(link);
    free(to);
    free(cost);
    free(parent);
    free(room);
    free(order);
    free(total);
    free(first);
    free(second);
    free(who);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* lanes = (int*)malloc(3 * n * sizeof(int));
    long long* answer = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < 3 * (n - 1); i++) scanf("%d", &lanes[i]);
    best_arrivals(n, a, lanes, answer);
    for (int i = 0; i < n; i++) printf("%lld%c", answer[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
