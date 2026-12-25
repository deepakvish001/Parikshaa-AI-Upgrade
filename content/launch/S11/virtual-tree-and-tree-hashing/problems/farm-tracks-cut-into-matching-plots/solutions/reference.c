#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;

static u64 mix(u64 x) {
    x += 0x9E3779B97F4A7C15ULL;
    x = (x ^ (x >> 30)) * 0xBF58476D1CE4E5B9ULL;
    x = (x ^ (x >> 27)) * 0x94D049BB133111EBULL;
    return x ^ (x >> 31);
}

/* writes the good values of k into good, returns how many */
int plot_counts(int n, const int* parent, int* good) {
    static int size[30005], gates[30005];
    static u64 code[30005];
    int found = 0;
    for (int v = 1; v <= n; v++) size[v] = 1;
    for (int v = n; v > 1; v--) size[parent[v]] += size[v];
    for (int s = n; s >= 1; s--) {
        if (n % s) continue;
        int m = 0;
        for (int v = 1; v <= n; v++) if (size[v] % s == 0) gates[m++] = v;
        if (m != n / s) continue;
        for (int v = 1; v <= n; v++) code[v] = 1;
        for (int v = n; v > 1; v--)
            if (size[v] % s) code[parent[v]] += mix(code[v]);
        int same = 1;
        for (int i = 0; i < m; i++)
            if (code[gates[i]] != code[1]) same = 0;
        if (same) good[found++] = n / s;
    }
    return found;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int parent[30005], good[30005];
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int found = plot_counts(n, parent, good);
    printf("%d\n", found);
    for (int i = 0; i < found; i++) printf("%s%d", i ? " " : "", good[i]);
    printf("\n");
    return 0;
}
