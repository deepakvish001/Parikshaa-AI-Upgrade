#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[31];
    long long total;
} Place;

static int by_name(const void* a, const void* b) {
    return strcmp(((const Place*)a)->name, ((const Place*)b)->name);
}

/* Fills out (sorted by name, one entry per place) and returns how many entries. */
int visit_totals(int n, const long long* visits, char names[][31], Place* out) {
    int m = 0;
    for (int i = 0; i < n; i++) {
        int len = (int)strlen(names[i]);
        for (int end = 1; end <= len; end++) {
            if (end == len || names[i][end] == '.') {
                memcpy(out[m].name, names[i], end);
                out[m].name[end] = '\0';
                out[m].total = visits[i];
                m++;
            }
        }
    }
    qsort(out, m, sizeof(Place), by_name);
    int k = 0;
    for (int i = 0; i < m; i++) {
        if (k > 0 && strcmp(out[k - 1].name, out[i].name) == 0) out[k - 1].total += out[i].total;
        else out[k++] = out[i];
    }
    return k;
}

int main(void) {
    static long long visits[2000];
    static char names[2000][31];
    static Place out[62000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %30s", &visits[i], names[i]);
    int k = visit_totals(n, visits, names, out);
    for (int i = 0; i < k; i++) printf("%lld %s\n", out[i].total, out[i].name);
    return 0;
}
