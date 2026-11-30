#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no sorted set. So this reads every operation first, sorts the different names once
   and gives each its rank. A Fenwick tree over the ranks counts who is present; show walks the
   present names in rank order by asking for the 1st, 2nd, ... present rank. */
#define MAXQ 50000
static char op[MAXQ];
static char names[MAXQ][11];
static int id[MAXQ];
static char *sorted_names[MAXQ];
static int present[MAXQ + 1], tree[MAXQ + 1];
static int D;

static int cmp(const void *a, const void *b) {
    return strcmp(*(char *const *)a, *(char *const *)b);
}

static int rank_of(const char *s) {
    int lo = 0, hi = D - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (strcmp(sorted_names[mid], s) < 0) lo = mid + 1;
        else hi = mid;
    }
    return lo + 1;
}

static void bit_add(int i, int v) {
    for (; i <= D; i += i & -i) tree[i] += v;
}

static int kth(int k) { /* smallest rank r with k present ranks in 1..r */
    int p = 0, step = 1;
    while (step * 2 <= D) step *= 2;
    for (; step; step /= 2)
        if (p + step <= D && tree[p + step] < k) {
            p += step;
            k -= tree[p];
        }
    return p + 1;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char w[16];
    int m = 0;
    for (int k = 0; k < q; k++) {
        if (scanf("%15s", w) != 1) return 0;
        op[k] = w[0];
        if (w[0] != 's') {
            if (scanf("%10s", names[k]) != 1) return 0;
            sorted_names[m++] = names[k];
        }
    }
    qsort(sorted_names, m, sizeof(char *), cmp);
    D = 0;
    for (int i = 0; i < m; i++)
        if (D == 0 || strcmp(sorted_names[D - 1], sorted_names[i]) != 0) sorted_names[D++] = sorted_names[i];
    for (int k = 0; k < q; k++)
        if (op[k] != 's') id[k] = rank_of(names[k]);
    char *out = malloc((size_t)q * 6 + (size_t)MAXQ * 11 + 16);
    size_t len = 0;
    int count = 0;
    for (int k = 0; k < q; k++) {
        if (op[k] == 'a' && !present[id[k]]) {
            present[id[k]] = 1;
            bit_add(id[k], 1);
            count++;
        } else if (op[k] == 'd' && present[id[k]]) {
            present[id[k]] = 0;
            bit_add(id[k], -1);
            count--;
        } else if (op[k] == 's') {
            if (count == 0) {
                memcpy(out + len, "EMPTY", 5);
                len += 5;
            }
            for (int j = 1; j <= count; j++) {
                const char *s = sorted_names[kth(j) - 1];
                size_t L = strlen(s);
                if (j > 1) out[len++] = ' ';
                memcpy(out + len, s, L);
                len += L;
            }
            out[len++] = '\n';
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
