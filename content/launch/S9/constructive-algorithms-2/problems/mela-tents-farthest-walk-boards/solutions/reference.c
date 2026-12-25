#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* e[i] is the board of tent i+1. Writes the paths into a and b and returns their number, or -1. */
int camp_paths(int n, const int* e, int* a, int* b) {
    int top = 0;
    for (int i = 0; i < n; i++)
        if (e[i] > top) top = e[i];
    int mid = (top + 1) / 2;
    if (top >= n) return -1;
    int* have = (int*)calloc(top + 1, sizeof(int));
    int* head = (int*)calloc(top + 1, sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        have[e[i]]++;
        next[i + 1] = head[e[i]];
        head[e[i]] = i + 1;
    }
    for (int v = 0; v <= top; v++) {
        if (v < mid && have[v]) return -1;
        if (v == mid && have[v] != 1 + top % 2) return -1;
        if (v > mid && have[v] < 2) return -1;
    }
    int* path = (int*)malloc((top + 1) * sizeof(int));
    for (int i = 0; i <= top; i++) {
        int v = i > top - i ? i : top - i;
        path[i] = head[v];
        head[v] = next[head[v]];
    }
    int m = 0;
    for (int i = 0; i < top; i++) {
        a[m] = path[i];
        b[m++] = path[i + 1];
    }
    for (int v = mid + 1; v <= top; v++) {
        for (int tent = head[v]; tent; tent = next[tent]) {
            a[m] = path[v - 1];
            b[m++] = tent;
        }
    }
    free(have);
    free(head);
    free(next);
    free(path);
    return m;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* e = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &e[i]);
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    int m = camp_paths(n, e, a, b);
    if (m < 0) {
        printf("NO\n");
    } else {
        printf("YES\n");
        for (int i = 0; i < m; i++) printf("%d %d\n", a[i], b[i]);
    }
    free(e);
    free(a);
    free(b);
    return 0;
}
