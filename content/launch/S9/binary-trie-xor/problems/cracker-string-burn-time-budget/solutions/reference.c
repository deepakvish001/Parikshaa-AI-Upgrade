#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int child[2100100][2], alive_[2100100];
static int used = 1;

static void change(int value, int step) {
    int node = 0;
    for (int b = 19; b >= 0; b--) {
        int bit = (value >> b) & 1;
        if (!child[node][bit]) child[node][bit] = used++;
        node = child[node][bit];
        alive_[node] += step;
    }
}

int best_show(int n, int T, const int* c, const int* t) {
    int* pre = (int*)calloc(n + 1, sizeof(int));
    int* spent = (int*)calloc(n + 1, sizeof(int));
    change(0, 1);
    int left = 0, best = -1;
    for (int end = 1; end <= n; end++) {
        pre[end] = pre[end - 1] ^ c[end - 1];
        spent[end] = spent[end - 1] + t[end - 1];
        while (left < end && spent[end] - spent[left] > T) {
            change(pre[left], -1);
            left++;
        }
        if (left < end) {
            int node = 0, found = 0;
            for (int b = 19; b >= 0; b--) {
                int bit = 1 - ((pre[end] >> b) & 1);
                int nxt = child[node][bit];
                if (nxt && alive_[nxt]) {
                    found |= 1 << b;
                    node = nxt;
                } else {
                    node = child[node][1 - bit];
                }
            }
            if (found > best) best = found;
        }
        change(pre[end], 1);
    }
    free(pre);
    free(spent);
    return best;
}

int main(void) {
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    int* t = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    printf("%d\n", best_show(n, T, c, t));
    free(c);
    free(t);
    return 0;
}
