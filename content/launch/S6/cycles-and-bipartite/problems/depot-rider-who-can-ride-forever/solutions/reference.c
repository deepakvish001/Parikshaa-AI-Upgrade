#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int can_ride_forever(int n, int m, const int* a, const int* b) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    int* color = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        next[i] = head[a[i]];
        head[a[i]] = i;
    }
    int top = 0, found = 0;
    stack[top++] = 1;
    color[1] = 1;
    while (top > 0 && !found) {
        int u = stack[top - 1];
        int e = head[u];
        if (e >= 0) {
            int v = b[e];
            head[u] = next[e];
            if (color[v] == 1) found = 1;
            else if (color[v] == 0) {
                color[v] = 1;
                stack[top++] = v;
            }
        } else {
            color[u] = 2;
            top--;
        }
    }
    free(head); free(next); free(color); free(stack);
    return found;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    puts(can_ride_forever(n, m, a, b) ? "FOREVER" : "ENDS");
    free(a); free(b);
    return 0;
}
