#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the finishing minute of each voter (or -1) to out. */
void booth_times(int n, long long d, int k, int m, long long r, const long long* a, const int* s, const long long* w, long long* out) {
    int* line[2];
    int head[2] = {0, 0}, tail[2] = {0, 0};
    line[0] = malloc(n * sizeof(int));
    line[1] = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) out[i] = -1;
    long long now = 0;
    int run = 0, cast = 0, nxt = 0;
    while (1) {
        while (nxt < n && a[nxt] <= now) {
            line[s[nxt]][tail[s[nxt]]++] = nxt;
            nxt++;
        }
        for (int t = 0; t < 2; t++)
            while (head[t] < tail[t] && a[line[t][head[t]]] + w[line[t][head[t]]] < now) head[t]++;
        int rest = head[0] < tail[0], old = head[1] < tail[1];
        if (!old && !rest) {
            if (nxt == n) break;
            now = a[nxt];
            continue;
        }
        int who;
        if (old && (!rest || run < k)) {
            who = line[1][head[1]++];
            run++;
        } else {
            who = line[0][head[0]++];
            run = 0;
        }
        cast++;
        now += d;
        out[who] = now;
        if (cast % m == 0) now += r;
    }
    free(line[0]);
    free(line[1]);
}

static long long as[30005], ws[30005], outs[30005];
static int ss[30005];

int main(void) {
    int n, k, m;
    long long d, r;
    if (scanf("%d %lld %d %d %lld", &n, &d, &k, &m, &r) != 5) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %d %lld", &as[i], &ss[i], &ws[i]);
    booth_times(n, d, k, m, r, as, ss, ws, outs);
    for (int i = 0; i < n; i++) printf("%lld%c", outs[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
