#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Report j (0-based) is a[j], b[j], d[j]. Writes the 1-based numbers of the suspects in order and returns how many. */
int suspects(int n, int m, const int* a, const int* b, const int* d, int* found) {
    int* head = (int*)malloc(sizeof(int) * (n + 1));
    int* next = (int*)malloc(sizeof(int) * 2 * m);
    int* edge = (int*)malloc(sizeof(int) * 2 * m);
    int* depth = (int*)malloc(sizeof(int) * (n + 1));
    int* above = (int*)malloc(sizeof(int) * (n + 1));
    int* pointer = (int*)malloc(sizeof(int) * (n + 1));
    int* order = (int*)malloc(sizeof(int) * n);
    int* stack = (int*)malloc(sizeof(int) * n);
    int* wrong = (int*)calloc(n + 1, sizeof(int));
    int* good = (int*)calloc(n + 1, sizeof(int));
    char* is_tree = (char*)calloc(m, 1);
    char* chosen = (char*)calloc(m, 1);
    long long* height = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 0; v <= n; v++) {
        head[v] = -1;
        depth[v] = -1;
        above[v] = -1;
    }
    int used = 0;
    for (int e = 0; e < m; e++) {
        edge[used] = e;
        next[used] = head[a[e]];
        head[a[e]] = used++;
        if (a[e] != b[e]) {
            edge[used] = e;
            next[used] = head[b[e]];
            head[b[e]] = used++;
        }
    }
    memcpy(pointer, head, sizeof(int) * (n + 1));
    int count = 0;
    for (int root = 1; root <= n; root++) {
        if (depth[root] >= 0) continue;
        depth[root] = 0;
        order[count++] = root;
        int size = 0;
        stack[size++] = root;
        while (size > 0) {
            int u = stack[size - 1];
            if (pointer[u] < 0) {
                size--;
                continue;
            }
            int e = edge[pointer[u]];
            pointer[u] = next[pointer[u]];
            int v = a[e] + b[e] - u;
            if (depth[v] < 0) {
                depth[v] = depth[u] + 1;
                height[v] = height[u] + (a[e] == u ? d[e] : -d[e]);
                above[v] = e;
                is_tree[e] = 1;
                order[count++] = v;
                stack[size++] = v;
            }
        }
    }
    int bad = 0, first_bad = -1, same = 1;
    long long shift = 0;
    for (int e = 0; e < m; e++) {
        if (is_tree[e]) continue;
        int x = a[e], y = b[e];
        long long error = d[e] - (height[y] - height[x]);
        int low = depth[x] >= depth[y] ? x : y;
        int high = x + y - low;
        if (error != 0) {
            long long s = y == low ? error : -error;
            if (bad == 0) {
                shift = s;
                first_bad = e;
            } else if (s != shift) {
                same = 0;
            }
            bad++;
            wrong[low]++;
            wrong[high]--;
        } else {
            good[low]++;
            good[high]--;
        }
    }
    if (bad == 0) memset(chosen, 1, m);
    if (bad == 1) chosen[first_bad] = 1;
    for (int i = count - 1; i >= 0; i--) {
        int v = order[i], e = above[v];
        if (e < 0) continue;
        int parent = a[e] + b[e] - v;
        wrong[parent] += wrong[v];
        good[parent] += good[v];
        if (bad > 0 && wrong[v] == bad && good[v] == 0 && same) chosen[e] = 1;
    }
    int total = 0;
    for (int e = 0; e < m; e++) {
        if (chosen[e]) found[total++] = e + 1;
    }
    free(head);
    free(next);
    free(edge);
    free(depth);
    free(above);
    free(pointer);
    free(order);
    free(stack);
    free(wrong);
    free(good);
    free(is_tree);
    free(chosen);
    free(height);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    int* b = (int*)malloc(sizeof(int) * m);
    int* d = (int*)malloc(sizeof(int) * m);
    int* found = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &d[i]);
    int total = suspects(n, m, a, b, d, found);
    printf("%d\n", total);
    for (int i = 0; i < total; i++) printf("%s%d", i ? " " : "", found[i]);
    if (total) printf("\n");
    free(a);
    free(b);
    free(d);
    free(found);
    return 0;
}
