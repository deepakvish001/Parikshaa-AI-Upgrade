#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[v] for v = 2..n, h[v] for v = 1..n. Write the count of village v into out[v - 1]. */
void seen_flags(int n, const int *parent, const int *h, int *out) {
    static int head[50005], nxt[50005], value[50005], path[50005], place[50005], hidden[50005];
    static int before[50005], order[50005], todo[100010];
    for (int v = 1; v <= n; v++) value[v] = 1;
    for (int v = 2; v <= n; v++) {
        nxt[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    int length = 0, top = 0, count = 0;
    todo[top++] = 1;
    while (top > 0) {
        int v = todo[--top];
        if (v < 0) {
            path[place[-v]] = hidden[-v];
            length = before[-v];
            continue;
        }
        order[count++] = v;
        int low = 0, high = length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (h[path[mid]] >= h[v]) low = mid + 1;
            else high = mid;
        }
        if (low) value[path[low - 1]] -= 1;
        place[v] = low;
        hidden[v] = path[low];
        before[v] = length;
        path[low] = v;
        length = low + 1;
        todo[top++] = -v;
        for (int c = head[v]; c != 0; c = nxt[c]) todo[top++] = c;
    }
    for (int i = n - 1; i > 0; i--) value[parent[order[i]]] += value[order[i]];
    for (int v = 1; v <= n; v++) out[v - 1] = value[v];
}

int main(void) {
    static int parent[50005], h[50005], out[50005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int v = 2; v <= n; v++) if (scanf("%d", &parent[v]) != 1) return 0;
    for (int v = 1; v <= n; v++) if (scanf("%d", &h[v]) != 1) return 0;
    seen_flags(n, parent, h, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
