#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* walkway i joins a[i] and b[i]. Write m letters M or E and a final 0 into out, or the text -1. */
void split_shifts(int n, int m, const int* a, const int* b, char* out) {
    int room = 4 * m + 2 * n;
    int* degree = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(room * sizeof(int));
    int* to = (int*)malloc(room * sizeof(int));
    int* id = (int*)malloc(room * sizeof(int));
    int size = 0, total = m;
    for (int v = 0; v <= n; v++) head[v] = -1;
    for (int i = 0; i < m; i++) {
        degree[a[i]]++;
        degree[b[i]]++;
        to[size] = b[i]; id[size] = i; next[size] = head[a[i]]; head[a[i]] = size++;
        to[size] = a[i]; id[size] = i; next[size] = head[b[i]]; head[b[i]] = size++;
    }
    for (int v = 1; v <= n; v++)
        if (degree[v] % 2 == 1) {
            to[size] = 0; id[size] = total; next[size] = head[v]; head[v] = size++;
            to[size] = v; id[size] = total++; next[size] = head[0]; head[0] = size++;
        }
    char* used = (char*)calloc(total, 1);
    char* shift = (char*)malloc(total);
    memset(shift, 'M', total);
    int* starts = (int*)malloc((2 * n + 1) * sizeof(int));
    int count = 1;
    starts[0] = 0;
    for (int v = 1; v <= n; v++)
        if (degree[v] >= 4) starts[count++] = v;
    for (int v = 1; v <= n; v++) starts[count++] = v;
    int* stack = (int*)malloc((total + 1) * sizeof(int));
    int* came = (int*)malloc((total + 1) * sizeof(int));
    int* tour = (int*)malloc((total + 1) * sizeof(int));
    int possible = 1;
    for (int s = 0; s < count && possible; s++) {
        int start = starts[s], top = 0, length = 0;
        stack[0] = start;
        came[0] = -1;
        while (top >= 0) {
            int v = stack[top];
            while (head[v] >= 0 && used[id[head[v]]]) head[v] = next[head[v]];
            if (head[v] >= 0) {
                int k = head[v];
                head[v] = next[k];
                used[id[k]] = 1;
                stack[++top] = to[k];
                came[top] = id[k];
            } else {
                if (came[top] >= 0) tour[length++] = came[top];
                top--;
            }
        }
        if (start >= 1 && degree[start] == 2 && length % 2 == 1) possible = 0;
        for (int k = 0; k < length; k++) shift[tour[k]] = k % 2 == 0 ? 'M' : 'E';
    }
    if (possible) {
        memcpy(out, shift, m);
        out[m] = 0;
    } else {
        strcpy(out, "-1");
    }
    free(degree); free(head); free(next); free(to); free(id);
    free(used); free(shift); free(starts); free(stack); free(came); free(tour);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    char* out = (char*)malloc(m + 3);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    split_shifts(n, m, a, b, out);
    printf("%s\n", out);
    free(a); free(b); free(out);
    return 0;
}
