#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[100005];
static int secret_room = 1, used = 0, limit_q = 0;

int ask(int v) {
    if (++used > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    int a = v, b = secret_room, steps = 0;
    while (a != b) {
        if (a > b) a = up[a];
        else b = up[b];
        steps++;
    }
    return steps;
}

int find_room(int n, const int* parent) {
    static int size[100005], heavy[100005], light[100005], depth[100005], path[100005];
    for (int v = 1; v <= n; v++) size[v] = 1;
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        if (!heavy[p]) heavy[p] = v;
        else if (size[v] > size[heavy[p]]) {
            light[p] = heavy[p];
            heavy[p] = v;
        } else light[p] = v;
    }
    for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
    int d = ask(1);
    int top = 1;
    while (depth[top] < d) {
        int length = 0;
        for (int v = top; v != 0; v = heavy[v]) path[length++] = v;
        int end = path[length - 1];
        int meet = (d + depth[end] - ask(end)) / 2;
        int room = path[meet - depth[top]];
        if (meet == d) return room;
        top = light[room];
    }
    return top;
}

int main(void) {
    int n;
    if (scanf("%d %d", &n, &secret_room) != 2) return 0;
    for (int i = 2; i <= n; i++) if (scanf("%d", &up[i]) != 1) return 0;
    limit_q = 32 - __builtin_clz(n);
    printf("%d\n", find_room(n, up));
    return 0;
}
