#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[30001], members[30001];
static long long shift_[30001];
static int find_root(int x, long long* total) {
    *total = 0;
    while (parent[x] != x) { *total += shift_[x]; x = parent[x]; }
    return x;
}
/* lines holds q rows kind, a, b, d; d is 0 for a question. Returns a new string: the output lines joined by '\n'. */
char* wheel_log(int n, int q, const int* lines) {
    for (int i = 0; i <= n; i++) { parent[i] = i; members[i] = 1; shift_[i] = 0; }
    char* out = (char*)malloc((size_t)q * 24 + 1);
    int len = 0;
    long long g = 0;
    out[0] = 0;
    for (int t = 0; t < q; t++) {
        const int* line = lines + 4 * t;
        long long pa, pb;
        int ra = find_root(line[1], &pa);
        int rb = find_root(line[2], &pb);
        if (t > 0) out[len++] = '\n';
        if (line[0] == 1) {
            long long w = pa + line[3] - pb;
            if (ra == rb) {
                long long x = g, y = w < 0 ? -w : w;
                while (y) { long long r = x % y; x = y; y = r; }
                g = x;
            } else {
                if (members[ra] < members[rb]) { int s = ra; ra = rb; rb = s; w = -w; }
                parent[rb] = ra;
                shift_[rb] = w;
                members[ra] += members[rb];
            }
            len += sprintf(out + len, "%lld", g);
        } else if (ra != rb) {
            len += sprintf(out + len, "?");
        } else {
            long long diff = pb - pa;
            if (g) diff = (diff % g + g) % g;
            len += sprintf(out + len, "%lld", diff);
        }
    }
    return out;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* lines = (int*)calloc((size_t)q * 4, sizeof(int));
    for (int t = 0; t < q; t++) {
        int* line = lines + 4 * t;
        if (scanf("%d %d %d", &line[0], &line[1], &line[2]) != 3) return 0;
        if (line[0] == 1 && scanf("%d", &line[3]) != 1) return 0;
    }
    char* out = wheel_log(n, q, lines);
    puts(out);
    free(out);
    free(lines);
    return 0;
}
