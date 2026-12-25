#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[100005], nxt[200005], to[200005], outHead[100005], outNext[100005], outTo[100005], waiting[100005], outCount;
static void before(int a, int b) {
outTo[outCount] = b;
outNext[outCount] = outHead[a];
outHead[a] = outCount++;
waiting[b]++;
}

/* Telescopes are 1..n. Writes the packing order and returns its length, 0 if there is none. */
int pack_order(int n, const int* s, const int* u, const int* v, int* order) {
    static int left[100005], want[100005], leaves[100005], gone[100005], loop[100005], turns[100005], ready[100005];
    for (int i = 0; i <= n; i++) head[i] = outHead[i] = -1;
    for (int i = 0; i < n; i++) {
        to[2 * i] = v[i];
        nxt[2 * i] = head[u[i]];
        head[u[i]] = 2 * i;
        to[2 * i + 1] = u[i];
        nxt[2 * i + 1] = head[v[i]];
        head[v[i]] = 2 * i + 1;
        left[u[i]]++;
        left[v[i]]++;
    }
    int count = 0;
    for (int i = 1; i <= n; i++) {
        want[i] = 1 - s[i - 1];
        if (left[i] == 1) leaves[count++] = i;
    }
    for (int q = 0; q < count; q++) {
        int a = leaves[q];
        gone[a] = 1;
        for (int e = head[a]; e >= 0; e = nxt[e]) {
            int b = to[e];
            if (gone[b]) continue;
            if (want[a]) before(b, a);
            else {
                before(a, b);
                want[b] ^= 1;
            }
            if (--left[b] == 1) leaves[count++] = b;
        }
    }
    int start = 1;
    while (gone[start]) start++;
    int size = 0;
    loop[size++] = start;
    for (int last = 0, here = start;;) {
        int step = 0;
        for (int e = head[here]; e >= 0; e = nxt[e])
            if (!gone[to[e]] && to[e] != last) {
                step = to[e];
                break;
            }
        if (step == start) break;
        loop[size++] = step;
        last = here;
        here = step;
    }
    int all_odd = 1;
    for (int k = 0; k < size; k++) all_odd = all_odd && want[loop[k]];
    if (all_odd) return 0;
    int forward = 0;
    for (int k = 0; k < size; k++) {
        forward ^= want[loop[k]] ^ 1;
        turns[k] = forward;
    }
    if (forward) return 0;
    for (int k = 0; k < size; k++) {
        int a = loop[k], b = loop[(k + 1) % size];
        if (turns[k]) before(a, b);
        else before(b, a);
    }
    int top = 0, done = 0;
    for (int i = 1; i <= n; i++)
        if (!waiting[i]) ready[top++] = i;
    while (top > 0) {
        int a = ready[--top];
        order[done++] = a;
        for (int e = outHead[a]; e >= 0; e = outNext[e])
            if (--waiting[outTo[e]] == 0) ready[top++] = outTo[e];
    }
    return done;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* all = (int*)calloc(4 * n, sizeof(int));
    int *s = all, *u = all + n, *v = all + 2 * n, *order = all + 3 * n;
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    for (int i = 0; i < n; i++) scanf("%d %d", &u[i], &v[i]);
    int length = pack_order(n, s, u, v, order);
    if (length == 0) printf("-1\n");
    else {
        for (int i = 0; i < length; i++) printf("%d ", order[i]);
        printf("\n");
    }
    return 0;
}
