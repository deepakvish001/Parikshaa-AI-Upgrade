#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_root(int* root, int x) {
    while (root[x] != x) {
        root[x] = root[root[x]];
        x = root[x];
    }
    return x;
}

/* a[i], b[i] are the lockers of member i. Fills answer[0..s-1]; returns 0 if impossible, else 1. */
int certain_lockers(int n, int s, const int* a, const int* b, int* answer) {
    int* root = (int*)malloc(sizeof(int) * (n + 1));
    int* lockers = (int*)calloc(n + 1, sizeof(int));
    int* members = (int*)calloc(n + 1, sizeof(int));
    int* degree = (int*)calloc(n + 1, sizeof(int));
    for (int v = 0; v <= n; v++) root[v] = v;
    for (int i = 0; i < s; i++) {
        int x = find_root(root, a[i]), y = find_root(root, b[i]);
        if (x != y) root[x] = y;
    }
    for (int v = 1; v <= n; v++) lockers[find_root(root, v)]++;
    for (int i = 0; i < s; i++) members[find_root(root, a[i])]++;
    for (int v = 1; v <= n; v++)
        if (members[v] > lockers[v]) return 0;
    int* head = (int*)malloc(sizeof(int) * (n + 1));
    int* next = (int*)malloc(sizeof(int) * 2 * s);
    int* edge = (int*)malloc(sizeof(int) * 2 * s);
    for (int v = 0; v <= n; v++) head[v] = -1;
    int size = 0;
    for (int i = 0; i < s; i++) {
        answer[i] = 0;
        for (int side = 0; side < 2; side++) {
            int v = side ? b[i] : a[i];
            edge[size] = i;
            next[size] = head[v];
            head[v] = size++;
            degree[v]++;
        }
    }
    int* queue = (int*)malloc(sizeof(int) * (n + 1));
    char* done = (char*)calloc(s, 1);
    int tail = 0;
    for (int v = 1; v <= n; v++) {
        int r = find_root(root, v);
        if (degree[v] == 1 && members[r] == lockers[r]) queue[tail++] = v;
    }
    for (int at = 0; at < tail; at++) {
        int v = queue[at];
        for (int e = head[v]; e >= 0; e = next[e]) {
            int i = edge[e];
            if (!done[i]) {
                done[i] = 1;
                answer[i] = v;
                int other = a[i] + b[i] - v;
                degree[other]--;
                if (degree[other] == 1) queue[tail++] = other;
                break;
            }
        }
    }
    for (int i = 0; i < s; i++)
        if (!done[i] && a[i] == b[i]) answer[i] = a[i];
    return 1;
}

int main(void) {
    int n, s;
    if (scanf("%d %d", &n, &s) != 2) return 0;
    int* a = (int*)malloc(sizeof(int) * s);
    int* b = (int*)malloc(sizeof(int) * s);
    int* answer = (int*)malloc(sizeof(int) * s);
    for (int i = 0; i < s; i++) scanf("%d %d", &a[i], &b[i]);
    if (!certain_lockers(n, s, a, b, answer)) {
        printf("-1\n");
    } else {
        for (int i = 0; i < s; i++) printf("%d%c", answer[i], i + 1 < s ? ' ' : '\n');
    }
    return 0;
}
