#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* first index of list[from..to) that is not below value */
static int lower(const int* list, int from, int to, int value) {
    while (from < to) {
        int mid = (from + to) / 2;
        if (list[mid] < value) from = mid + 1;
        else to = mid;
    }
    return from;
}

static int* zeros(int count) {
    return (int*)calloc(count, sizeof(int));
}

/* forward[i] is where phone i forwards (forward[0] is unused). Question i is (u[i], t[i]); its answer goes to out[i]. */
void shared_rings(int n, const int* forward, int q, const int* u, const long long* t, int* out) {
    int *waiting = zeros(n + 1), *peeled = zeros(n), *size = zeros(n + 1);
    for (int i = 1; i <= n; i++) waiting[forward[i]]++;
    int count = 0;
    for (int i = 1; i <= n; i++)
        if (!waiting[i]) peeled[count++] = i;
    for (int at = 0; at < count; at++) {
        int y = forward[peeled[at]];
        if (--waiting[y] == 0) peeled[count++] = y;
    }
    for (int i = 1; i <= n; i++) size[i] = 1;
    int *head = zeros(n + 1), *sibling = zeros(n + 1);
    for (int at = 0; at < count; at++) {
        int x = peeled[at];
        size[forward[x]] += size[x];
        sibling[x] = head[forward[x]];
        head[forward[x]] = x;
    }
    int *first_asked = zeros(n + 1), *next_asked = zeros(q);
    for (int i = 0; i < q; i++) {
        next_asked[i] = first_asked[u[i]];
        first_asked[u[i]] = i + 1;
    }
    int *depth = zeros(n + 1), *key = zeros(n + 1), *tin = zeros(n + 1), *path = zeros(n + 1);
    int *node_at = zeros(n), *target = zeros(q), *stack = zeros(n + 1), *ring = zeros(n), *done = zeros(n + 1);
    int timer = 0, groups = 0;
    for (int start = 1; start <= n; start++) {
        if (!waiting[start] || done[start]) continue;
        int length = 0, walk = start;
        do {
            ring[length++] = walk;
            done[walk] = 1;
            walk = forward[walk];
        } while (walk != start);
        for (int place = 0; place < length; place++) {
            int top = 0;
            stack[top++] = ring[place];
            while (top > 0) {
                int x = stack[--top];
                int d = depth[x];
                tin[x] = timer;
                node_at[timer++] = x;
                path[d] = x;
                key[x] = groups + ((place - d) % length + length) % length;
                for (int i = first_asked[x]; i; i = next_asked[i - 1])
                    if (t[i - 1] < d) target[i - 1] = path[d - t[i - 1]];
                for (int c = head[x]; c; c = sibling[c]) {
                    depth[c] = d + 1;
                    stack[top++] = c;
                }
            }
        }
        groups += length;
    }
    /* tin values by depth, then depths by phase, both as ranges of one array */
    int *level_start = zeros(n + 2), *level = zeros(n), *same_start = zeros(n + 2), *same = zeros(n), *fill = zeros(n + 2);
    for (int x = 1; x <= n; x++) {
        level_start[depth[x] + 1]++;
        same_start[key[x] + 1]++;
    }
    for (int i = 1; i <= n + 1; i++) {
        level_start[i] += level_start[i - 1];
        same_start[i] += same_start[i - 1];
    }
    memcpy(fill, level_start, (n + 2) * sizeof(int));
    for (int moment = 0; moment < n; moment++) level[fill[depth[node_at[moment]]]++] = moment;
    memcpy(fill, same_start, (n + 2) * sizeof(int));
    for (int i = 0; i < n; i++) {
        int x = node_at[level[i]];
        same[fill[key[x]]++] = depth[x];
    }
    for (int i = 0; i < q; i++) {
        int d = depth[u[i]];
        if (t[i] < d) {
            int v = target[i];
            out[i] = lower(level, level_start[d], level_start[d + 1], tin[v] + size[v]) - lower(level, level_start[d], level_start[d + 1], tin[v]);
        } else {
            int k = key[u[i]];
            int limit = t[i] < n ? (int)t[i] : n;
            out[i] = lower(same, same_start[k], same_start[k + 1], limit + 1) - same_start[k];
        }
    }
    free(waiting), free(peeled), free(size), free(head), free(sibling), free(first_asked), free(next_asked);
    free(depth), free(key), free(tin), free(path), free(node_at), free(target), free(stack), free(ring), free(done);
    free(level_start), free(level), free(same_start), free(same), free(fill);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* forward = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &forward[i]);
    int* u = (int*)malloc(q * sizeof(int));
    long long* t = (long long*)malloc(q * sizeof(long long));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %lld", &u[i], &t[i]);
    shared_rings(n, forward, q, u, t, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    free(forward);
    free(u);
    free(t);
    free(out);
    return 0;
}
