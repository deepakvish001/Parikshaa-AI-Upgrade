#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Keeps value[0 .. size - 1] sorted from large to small and drops the smallest. */
static void offer(int* value, int* who, int size, int x, int child) {
    if (x <= value[size - 1]) return;
    int i = size - 1;
    while (i > 0 && value[i - 1] < x) {
        value[i] = value[i - 1];
        who[i] = who[i - 1];
        i--;
    }
    value[i] = x;
    who[i] = child;
}

static int larger(int a, int b) { return a > b ? a : b; }

/* Road i joins u[i] and v[i]. answer[i] must get the result for road i. */
void worst_trips(int n, const int* u, const int* v, int* answer) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(2 * n, sizeof(int));
    int* to = (int*)calloc(2 * n, sizeof(int));
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        to[++edges] = v[i];
        next[edges] = head[u[i]];
        head[u[i]] = edges;
        to[++edges] = u[i];
        next[edges] = head[v[i]];
        head[v[i]] = edges;
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    order[0] = 1;
    for (int at = 0, size = 1; at < size; at++) {
        int x = order[at];
        for (int e = head[x]; e != 0; e = next[e])
            if (to[e] != parent[x]) {
                parent[to[e]] = x;
                order[size++] = to[e];
            }
    }
    int* arm = (int*)calloc(3 * n + 3, sizeof(int));
    int* arm_of = (int*)calloc(3 * n + 3, sizeof(int));
    int* inner = (int*)calloc(2 * n + 2, sizeof(int));
    int* inner_of = (int*)calloc(2 * n + 2, sizeof(int));
    int* long_in = (int*)calloc(n + 1, sizeof(int));
    for (int at = n - 1; at >= 1; at--) {
        int c = order[at], p = parent[c];
        long_in[c] = larger(inner[2 * c], arm[3 * c] + arm[3 * c + 1]);
        offer(arm + 3 * p, arm_of + 3 * p, 3, arm[3 * c] + 1, c);
        offer(inner + 2 * p, inner_of + 2 * p, 2, long_in[c], c);
    }
    int* up_arm = (int*)calloc(n + 1, sizeof(int));
    int* up_long = (int*)calloc(n + 1, sizeof(int));
    for (int at = 1; at < n; at++) {
        int c = order[at], p = parent[c];
        int first = up_arm[p], second = 0;
        for (int i = 3 * p; i < 3 * p + 3; i++) {
            if (arm_of[i] == c) continue;
            if (arm[i] > first) {
                second = first;
                first = arm[i];
            } else if (arm[i] > second) {
                second = arm[i];
            }
        }
        up_arm[c] = first + 1;
        int other = inner_of[2 * p] != c ? inner[2 * p] : inner[2 * p + 1];
        up_long[c] = larger(up_long[p], larger(other, first + second));
    }
    for (int i = 0; i < n - 1; i++) {
        int c = parent[u[i]] == v[i] ? u[i] : v[i];
        int one = long_in[c], two = up_long[c];
        answer[i] = larger(larger(one, two), (one + 1) / 2 + (two + 1) / 2 + 1);
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    worst_trips(n, u, v, answer);
    for (int i = 0; i < n - 1; i++) printf("%d%c", answer[i], i + 2 == n ? '\n' : ' ');
    return 0;
}
