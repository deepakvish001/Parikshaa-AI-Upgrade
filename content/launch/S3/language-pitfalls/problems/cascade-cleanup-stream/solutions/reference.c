#include <stdio.h>
#include <stdlib.h>

/* C has no ready set, so we keep the children as fixed linked lists (head and next), an alive
   flag, and for each record the number of its alive children. Closing v lowers its parent's
   count once and walks the subtree with an explicit stack, skipping records already closed.
   Every record is closed at most once, and every child link is looked at once: O(n + m). */
static int par[100001], head[100001], nxt[100001], kidsAlive[100001], st[100001];
static char alive[100001];
static char *buf;
static size_t len, at;

static int next_int(void) {
    while (at < len && (buf[at] < '0' || buf[at] > '9')) at++;
    int v = 0;
    while (at < len && buf[at] >= '0' && buf[at] <= '9') v = v * 10 + (buf[at++] - '0');
    return v;
}

int main(void) {
    size_t cap = 1 << 20, got;
    buf = malloc(cap);
    while ((got = fread(buf + len, 1, cap - len, stdin)) > 0) {
        len += got;
        if (len == cap) buf = realloc(buf, cap *= 2);
    }
    int n = next_int(), m = next_int();
    for (int i = 1; i <= n; i++) {
        par[i] = next_int();
        alive[i] = 1;
    }
    for (int i = n; i >= 1; i--) {
        if (par[i] != 0) {
            nxt[i] = head[par[i]];
            head[par[i]] = i;
            kidsAlive[par[i]]++;
        }
    }
    long long aliveCount = n;
    char *out = malloc((size_t)m * 8 + 16);
    size_t olen = 0;
    while (m--) {
        int t = next_int();
        long long res;
        if (t == 2) res = aliveCount;
        else {
            int v = next_int();
            if (t == 3) res = alive[v] ? kidsAlive[v] : 0;
            else if (!alive[v]) res = 0;
            else {
                if (par[v] != 0) kidsAlive[par[v]]--;
                int top = 0;
                long long removed = 0;
                st[top++] = v;
                while (top > 0) {
                    int u = st[--top];
                    alive[u] = 0;
                    removed++;
                    for (int c = head[u]; c != 0; c = nxt[c])
                        if (alive[c]) st[top++] = c;
                }
                aliveCount -= removed;
                res = removed;
            }
        }
        olen += (size_t)sprintf(out + olen, "%lld\n", res);
    }
    fwrite(out, 1, olen, stdout);
    return 0;
}
