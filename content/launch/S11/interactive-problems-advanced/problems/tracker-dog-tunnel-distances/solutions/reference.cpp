#include <bits/stdc++.h>
using namespace std;

static vector<int> up;
static int secretRoom = 1, used = 0, limitQ = 0;

int ask(int v) {
    if (++used > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    int a = v, b = secretRoom, steps = 0;
    while (a != b) {
        if (a > b) a = up[a];
        else b = up[b];
        steps++;
    }
    return steps;
}

int findRoom(int n, const vector<int>& parent) {
    vector<int> size(n + 1, 1), heavy(n + 1, 0), light(n + 1, 0), depth(n + 1, 0);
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
        vector<int> path{top};
        while (heavy[path.back()]) path.push_back(heavy[path.back()]);
        int end = path.back();
        int meet = (d + depth[end] - ask(end)) / 2;  // viz: down
        int room = path[meet - depth[top]];
        if (meet == d) return room;
        top = light[room];  // viz: turn
    }
    return top;
}

int main() {
    int n;
    if (scanf("%d %d", &n, &secretRoom) != 2) return 0;
    up.assign(n + 1, 0);
    for (int i = 2; i <= n; i++) if (scanf("%d", &up[i]) != 1) return 0;
    limitQ = 32 - __builtin_clz(n);
    printf("%d\n", findRoom(n, up));
    return 0;
}
