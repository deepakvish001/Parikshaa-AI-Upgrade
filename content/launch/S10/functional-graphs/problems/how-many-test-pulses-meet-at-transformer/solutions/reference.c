#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* first index in list[from, end) whose value is at least x */
static int first_at_least(const int* list, int from, int end, long long x) {
    while (from < end) {
        int mid = (from + end) / 2;
        if (list[mid] < x) from = mid + 1;
        else end = mid;
    }
    return from;
}

static int* zeros(int count) {
    return (int*)calloc(count, sizeof(int));
}

/* to[i] for i = 1..n; question j is (vs[j], ks[j]). Writes the answers into answer. */
void count_pulses(int n, const int* to, int q, const int* vs, const long long* ks, int* answer) {
    int *waiting = zeros(n + 1), *order = zeros(n + 1), *stack = zeros(n + 1);
    int *loop_len = zeros(n + 1), *place = zeros(n + 1), *base = zeros(n + 1);
    int *depth = zeros(n + 1), *root = zeros(n + 1), *sub = zeros(n + 1), *tin = zeros(n + 1);
    int *first_child = zeros(n + 1), *next_child = zeros(n + 1), *seq = zeros(n + 1);
    int *level_start = zeros(n + 2), *fill = zeros(n + 2), *level_tin = zeros(n + 1), *level_node = zeros(n + 1);
    int *cls = zeros(n + 1), *group_start = zeros(n + 2), *put = zeros(n + 2), *group = zeros(n + 1);
    int size = 0, top = 0, classes = 0, timer = 0;
    for (int i = 1; i <= n; i++) waiting[to[i]]++;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order[size++] = i;
    for (int head = 0; head < size; head++) {
        int w = to[order[head]];
        if (--waiting[w] == 0) order[size++] = w;
    }
    for (int s = 1; s <= n; s++) {
        if (waiting[s] == 0 || loop_len[s] > 0) continue;
        int len = 1;
        for (int x = to[s]; x != s; x = to[x]) len++;
        int x = s;
        for (int i = 0; i < len; i++, x = to[x]) {
            loop_len[x] = len;
            place[x] = i;
            base[x] = classes;
            stack[top++] = x;
        }
        classes += len;
    }
    for (int v = 1; v <= n; v++) sub[v] = 1;
    for (int i = 0; i < size; i++) {
        int v = order[i];
        sub[to[v]] += sub[v];
        next_child[v] = first_child[to[v]];
        first_child[to[v]] = v;
    }
    for (int i = 0; i < top; i++) root[stack[i]] = stack[i];
    for (int i = size - 1; i >= 0; i--) {
        int v = order[i], w = to[v];
        depth[v] = depth[w] + 1;
        root[v] = root[w];
    }
    while (top > 0) {
        int v = stack[--top];
        tin[v] = timer;
        seq[timer++] = v;
        for (int c = first_child[v]; c != 0; c = next_child[c]) stack[top++] = c;
    }
    for (int v = 1; v <= n; v++) level_start[depth[v] + 1]++;
    for (int d = 0; d <= n; d++) level_start[d + 1] += level_start[d];
    for (int d = 0; d <= n; d++) fill[d] = level_start[d];
    for (int t = 0; t < n; t++) {
        int at = fill[depth[seq[t]]]++;
        level_tin[at] = t;
        level_node[at] = seq[t];
    }
    for (int v = 1; v <= n; v++) {
        int r = root[v];
        cls[v] = base[r] + ((place[r] - depth[v]) % loop_len[r] + loop_len[r]) % loop_len[r];
        group_start[cls[v] + 1]++;
    }
    for (int c = 0; c < classes; c++) group_start[c + 1] += group_start[c];
    for (int c = 0; c < classes; c++) put[c] = group_start[c];
    for (int i = 0; i < n; i++) {
        int v = level_node[i];
        group[put[cls[v]]++] = depth[v];
    }
    for (int j = 0; j < q; j++) {
        int v = vs[j];
        long long k = ks[j];
        answer[j] = 0;
        if (loop_len[v] > 0) {
            long long len = loop_len[v];
            int c = base[v] + (int)((place[v] - k % len + len) % len);
            answer[j] = first_at_least(group, group_start[c], group_start[c + 1], k + 1) - group_start[c];
        } else if (depth[v] + k < n) {
            int d = (int)(depth[v] + k);
            int low = first_at_least(level_tin, level_start[d], level_start[d + 1], tin[v]);
            answer[j] = first_at_least(level_tin, level_start[d], level_start[d + 1], tin[v] + sub[v]) - low;
        }
    }
    free(waiting); free(order); free(stack); free(loop_len); free(place); free(base);
    free(depth); free(root); free(sub); free(tin); free(first_child); free(next_child);
    free(seq); free(level_start); free(fill); free(level_tin); free(level_node);
    free(cls); free(group_start); free(put); free(group);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* to = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    int* vs = (int*)calloc(q, sizeof(int));
    long long* ks = (long long*)calloc(q, sizeof(long long));
    for (int j = 0; j < q; j++) scanf("%d %lld", &vs[j], &ks[j]);
    int* answer = (int*)calloc(q, sizeof(int));
    count_pulses(n, to, q, vs, ks, answer);
    for (int j = 0; j < q; j++) printf("%d\n", answer[j]);
    free(to); free(vs); free(ks); free(answer);
    return 0;
}
