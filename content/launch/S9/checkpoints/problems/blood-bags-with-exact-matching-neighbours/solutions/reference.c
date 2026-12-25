#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* c[0..k-1] are the bags of groups 1..k. Fills row[0..n-1] and returns 1, or returns 0 if impossible. */
int arrange(int n, int k, int m, const int* c, int* row) {
    int blocks = n - m;
    int half = (blocks + 1) / 2;
    long long most = 0;
    for (int g = 0; g < k; g++) most += c[g] < half ? c[g] : half;
    if (blocks < k || most < blocks) return 0;
    int* own = (int*)malloc(k * sizeof(int));
    int spare = blocks - k;
    for (int g = 0; g < k; g++) {
        int cap = (c[g] < half ? c[g] : half) - 1;
        int more = spare < cap ? spare : cap;
        own[g] = 1 + more;
        spare -= more;
    }
    int* start = (int*)calloc(blocks + 2, sizeof(int));
    for (int g = 0; g < k; g++) start[own[g]]++;
    for (int v = blocks, sum = 0; v >= 0; v--) {
        int here = start[v];
        start[v] = sum;
        sum += here;
    }
    int* order = (int*)malloc(k * sizeof(int));
    for (int g = 0; g < k; g++) order[start[own[g]]++] = g;
    int* slot = (int*)malloc(blocks * sizeof(int));
    int at = 0;
    for (int j = 0; j < k; j++) {
        for (int i = 0; i < own[order[j]]; i++) {
            slot[at] = order[j];
            at += 2;
            if (at >= blocks) at = 1;
        }
    }
    char* seen = (char*)calloc(k, 1);
    int pos = 0;
    for (int b = 0; b < blocks; b++) {
        int g = slot[b];
        int len = seen[g] ? 1 : c[g] - own[g] + 1;
        seen[g] = 1;
        for (int i = 0; i < len; i++) row[pos++] = g + 1;
    }
    free(own);
    free(start);
    free(order);
    free(slot);
    free(seen);
    return 1;
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    int* c = (int*)malloc(k * sizeof(int));
    int* row = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &c[i]);
    if (!arrange(n, k, m, c, row)) printf("-1");
    else for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", row[i]);
    printf("\n");
    free(c);
    free(row);
    return 0;
}
