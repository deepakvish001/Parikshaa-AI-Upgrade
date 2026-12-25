#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the number of beads after 1, 2, ..., n layers into out[0..n-1]. */
void missing_beads(int n, int k, const char* s, long long* out) {
    int cap = 2 * n + 2, states = 1, last = 0;
    int(*nxt)[26] = calloc(cap, sizeof *nxt); /* state 0 is the empty string, 0 means "no transition" */
    int* link = calloc(cap, sizeof(int));
    int* len = calloc(cap, sizeof(int));
    int* kids = calloc(cap, sizeof(int));
    int* reads = calloc(cap, sizeof(int));
    long long total = k;
    link[0] = -1;
    for (int i = 0; i < n; i++) {
        int x = s[i] - 'a', cur = states++, p = last, up = 0;
        len[cur] = i + 1;
        while (p != -1 && !nxt[p][x]) {
            nxt[p][x] = cur;
            reads[p]++;
            total += (long long)kids[p] * (len[p] + 2);
            total -= p ? len[link[p]] + 2 : 1;
            p = link[p];
        }
        if (p != -1) {
            up = nxt[p][x];
            if (len[up] != len[p] + 1) {
                int q = up;
                up = states++;
                memcpy(nxt[up], nxt[q], sizeof nxt[q]);
                reads[up] = reads[q];
                link[up] = link[q];
                len[up] = len[p] + 1;
                kids[up] = 1;
                link[q] = up;
                while (p != -1 && nxt[p][x] == q) {
                    nxt[p][x] = up;
                    p = link[p];
                }
            }
        }
        link[cur] = up;
        kids[up]++;
        total += (long long)reads[up] * (len[up] + 2);
        last = cur;
        out[i] = total;
    }
    free(nxt);
    free(link);
    free(len);
    free(kids);
    free(reads);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char* s = malloc(n + 1);
    if (scanf("%s", s) != 1) return 0;
    long long* out = malloc(n * sizeof(long long));
    missing_beads(n, k, s, out);
    for (int i = 0; i < n; i++) printf("%lld\n", out[i]);
    free(s);
    free(out);
    return 0;
}
