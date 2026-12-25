#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* corridor i joins a[i] and b[i]. Write the critical rooms into answer in increasing order and return how many. */
int critical_rooms(int n, int m, const int* a, const int* b, int* answer) {
    int* head = (int*)malloc(sizeof(int) * (n + 1));
    int* next = (int*)malloc(sizeof(int) * (2 * m + 1));
    int* to = (int*)malloc(sizeof(int) * (2 * m + 1));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int edges = 0;
    for (int i = 0; i < m; i++) {
        to[edges] = b[i];
        next[edges] = head[a[i]];
        head[a[i]] = edges++;
        to[edges] = a[i];
        next[edges] = head[b[i]];
        head[b[i]] = edges++;
    }
    int* num = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc(sizeof(int) * (n + 1));
    char* critical = (char*)calloc(n + 1, 1);
    int top = 0, clock = 1, root_children = 0;
    num[1] = low[1] = 1;
    stack[top++] = 1;
    while (top > 0) {
        int u = stack[top - 1];
        if (head[u] >= 0) {
            int v = to[head[u]];
            head[u] = next[head[u]];
            if (num[v] == 0) {
                num[v] = low[v] = ++clock;
                stack[top++] = v;
            } else if (top < 2 || v != stack[top - 2]) {
                if (num[v] < low[u]) low[u] = num[v];
            }
        } else {
            top--;
            if (top > 0) {
                int p = stack[top - 1];
                if (low[u] < low[p]) low[p] = low[u];
                if (p == 1) root_children++;
                else if (low[u] >= num[p]) critical[p] = 1;
            }
        }
    }
    critical[1] = root_children >= 2;
    int total = 0;
    for (int u = 1; u <= n; u++) {
        if (critical[u]) answer[total++] = u;
    }
    free(head);
    free(next);
    free(to);
    free(num);
    free(low);
    free(stack);
    free(critical);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(sizeof(int) * (m + 1));
    int* b = (int*)malloc(sizeof(int) * (m + 1));
    int* answer = (int*)malloc(sizeof(int) * (n + 1));
    for (int i = 0; i < m; i++) {
        if (scanf("%d %d", &a[i], &b[i]) != 2) return 0;
    }
    int total = critical_rooms(n, m, a, b, answer);
    printf("%d", total);
    for (int i = 0; i < total; i++) printf(" %d", answer[i]);
    printf("\n");
    free(a);
    free(b);
    free(answer);
    return 0;
}
