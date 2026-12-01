#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    /* the sum of n is at most 10^5: each value has at most 6 digits plus a space */
    char *out = malloc(8 * 100000 + 4 * (size_t)t + 16);
    size_t len = 0;
    int *q = malloc(sizeof(int) * 100001);
    int *p = malloc(sizeof(int) * 100001);
    char *isRec = malloc(100003);
    for (int c = 0; c < t; c++) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &q[i]);
        int bad = 0;
        for (int i = 1; i < n; i++)
            if (q[i] < q[i - 1]) { bad = 1; break; }
        if (bad) { len += (size_t)sprintf(out + len, "-1\n"); continue; }
        for (int v = 0; v <= n + 1; v++) isRec[v] = 0;
        isRec[q[0]] = 1;
        for (int i = 1; i < n; i++)
            if (q[i] > q[i - 1]) isRec[q[i]] = 1;
        int v = 1, stuck = 0;
        for (int i = 0; i < n; i++) {
            if (i == 0 || q[i] > q[i - 1]) { p[i] = q[i]; continue; }
            while (v <= n && isRec[v]) v++;
            if (v >= q[i]) { stuck = 1; break; }
            p[i] = v++;
        }
        if (stuck) { len += (size_t)sprintf(out + len, "-1\n"); continue; }
        for (int i = 0; i < n; i++)
            len += (size_t)sprintf(out + len, i ? " %d" : "%d", p[i]);
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out); free(q); free(p); free(isRec);
    return 0;
}
