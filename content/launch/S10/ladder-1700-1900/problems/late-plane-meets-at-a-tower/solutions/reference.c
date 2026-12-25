#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up_table[17][50001];
static int tail_len[50001], loop_id[50001], ring_pos[50001], entry_at[50001], ring_size[50002];
static int state_of[50001], path_of[50001];

static int jump_by(int x, long long k) {
    if (k > tail_len[x]) k = tail_len[x] + (k - tail_len[x]) % ring_size[loop_id[x]];
    for (int level = 0; k; level++, k >>= 1)
        if (k & 1) x = up_table[level][x];
    return x;
}
/* nxt[i] is the tower after i. Question i is (a[i], b[i], w[i]); write its answer to out[i]. */
void meeting_minutes(int n, const int* nxt, int q, const int* a, const int* b, const int* w, long long* out) {
    for (int i = 1; i <= n; i++) up_table[0][i] = nxt[i];
    for (int l = 1; l < 17; l++)
        for (int i = 1; i <= n; i++) up_table[l][i] = up_table[l - 1][up_table[l - 1][i]];
    int loops = 0;
    for (int start = 1; start <= n; start++) {
        int len = 0, x = start;
        while (!state_of[x]) {
            state_of[x] = 1;
            path_of[len++] = x;
            x = nxt[x];
        }
        if (state_of[x] == 1) {
            int from = 0;
            while (path_of[from] != x) from++;
            loops++;
            for (int i = from; i < len; i++) {
                int v = path_of[i];
                loop_id[v] = loops;
                ring_pos[v] = i - from;
                entry_at[v] = v;
                state_of[v] = 2;
            }
            ring_size[loops] = len - from;
            len = from;
        }
        for (int i = len - 1; i >= 0; i--) {
            int v = path_of[i], y = nxt[v];
            tail_len[v] = tail_len[y] + 1;
            loop_id[v] = loop_id[y];
            entry_at[v] = entry_at[y];
            state_of[v] = 2;
        }
    }
    for (int k = 0; k < q; k++) {
        int s = a[k], e = b[k];
        long long first = -1;
        if (loop_id[s] == loop_id[e]) {
            if (tail_len[e]) {
                if (tail_len[s] >= tail_len[e] && jump_by(s, tail_len[s] - tail_len[e]) == e) first = tail_len[s] - tail_len[e];
            } else {
                int len = ring_size[loop_id[s]];
                first = tail_len[s] + (ring_pos[e] - ring_pos[entry_at[s]] + len) % len;
            }
        }
        if (first < 0 || first > w[k]) {
            first = -1;
            int x = jump_by(s, w[k]), y = e;
            if (loop_id[x] == loop_id[y] && jump_by(x, n) == jump_by(y, n)) {
                long long t = w[k];
                if (x != y) {
                    for (int l = 15; l >= 0; l--)
                        if (up_table[l][x] != up_table[l][y]) {
                            x = up_table[l][x];
                            y = up_table[l][y];
                            t += 1 << l;
                        }
                    t++;
                }
                first = t;
            }
        }
        out[k] = first;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* nxt = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    int* a = malloc(q * sizeof(int));
    int* b = malloc(q * sizeof(int));
    int* w = malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &a[i], &b[i], &w[i]);
    long long* out = malloc(q * sizeof(long long));
    meeting_minutes(n, nxt, q, a, b, w, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
