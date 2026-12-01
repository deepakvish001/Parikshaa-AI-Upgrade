#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no map or set. Read everything first, sort the different tags alphabetically and
   give each its rank r, so "alphabetical order" becomes "smaller r". A board entry is then
   1 number: key = count * 2^17 + (2^17 - 1 - r). The largest key is the most used tag, ties
   by the alphabet. A max-heap of keys with lazy deletion: an entry whose count is no longer
   the tag's count is stale and skipped. */
#define SH 17
static char buf[1 << 21];
static char *tok[100005];
static char *uniq[100005];
static int cnt[100005];
static long long heap[200010];
static int hs;

static int cmpstr(const void *a, const void *b) { return strcmp(*(char *const *)a, *(char *const *)b); }

static void push(long long v) {
    int i = hs++;
    heap[i] = v;
    while (i > 0 && heap[(i - 1) / 2] < heap[i]) {
        long long t = heap[(i - 1) / 2];
        heap[(i - 1) / 2] = heap[i];
        heap[i] = t;
        i = (i - 1) / 2;
    }
}

static long long pop(void) {
    long long top = heap[0];
    heap[0] = heap[--hs];
    int i = 0;
    for (;;) {
        int s = i, l = 2 * i + 1, r = l + 1;
        if (l < hs && heap[l] > heap[s]) s = l;
        if (r < hs && heap[r] > heap[s]) s = r;
        if (s == i) break;
        long long t = heap[s];
        heap[s] = heap[i];
        heap[i] = t;
        i = s;
    }
    return top;
}

int main(void) {
    size_t len = fread(buf, 1, sizeof(buf) - 1, stdin);
    buf[len] = 0;
    char *p = strtok(buf, " \r\n\t");
    int q = atoi(p);
    int k = atoi(strtok(NULL, " \r\n\t"));
    int nu = 0;
    for (int i = 0; i < q; i++) {
        tok[i] = strtok(NULL, " \r\n\t");
        if (tok[i][0] != '?') uniq[nu++] = tok[i];
    }
    qsort(uniq, nu, sizeof(char *), cmpstr);
    int d = 0;
    for (int i = 0; i < nu; i++)
        if (d == 0 || strcmp(uniq[d - 1], uniq[i]) != 0) uniq[d++] = uniq[i];
    char *out = malloc(1 << 21);
    size_t olen = 0;
    long long got[10];
    for (int i = 0; i < q; i++) {
        if (tok[i][0] != '?') {
            char **f = bsearch(&tok[i], uniq, d, sizeof(char *), cmpstr);
            int r = (int)(f - uniq);
            cnt[r]++;
            push(((long long)cnt[r] << SH) + ((1 << SH) - 1 - r));
            continue;
        }
        int g = 0;
        while (hs > 0 && g < k) {
            long long v = pop();
            int r = (1 << SH) - 1 - (int)(v & ((1 << SH) - 1));
            if (cnt[r] == (int)(v >> SH)) got[g++] = v;
        }
        if (g == 0) olen += sprintf(out + olen, "EMPTY\n");
        for (int j = 0; j < g; j++) {
            int r = (1 << SH) - 1 - (int)(got[j] & ((1 << SH) - 1));
            olen += sprintf(out + olen, j + 1 < g ? "%s %d " : "%s %d\n", uniq[r], cnt[r]);
            push(got[j]);
        }
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
