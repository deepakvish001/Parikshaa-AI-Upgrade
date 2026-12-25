#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root_of(int* parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}
/* switch i flips lamps l[i]..r[i]. Returns the number of sets modulo 10^9 + 7. */
long long count_choices(const char* target, int m, const int* l, const int* r) {
    int n = (int)strlen(target);
    int* odd = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) {
        int left = i ? target[i - 1] - '0' : 0;
        int right = i < n ? target[i] - '0' : 0;
        odd[i] = left ^ right;
        parent[i] = i;
    }
    int groups = n + 1;
    for (int i = 0; i < m; i++) {
        int a = root_of(parent, l[i] - 1), b = root_of(parent, r[i]);
        if (a != b) {
            parent[a] = b;
            odd[b] ^= odd[a];
            groups--;
        }
    }
    long long ways = 1;
    for (int i = m - (n + 1 - groups); i > 0; i--) ways = ways * 2 % 1000000007;
    for (int x = 0; x <= n; x++)
        if (parent[x] == x && odd[x]) ways = 0;
    free(odd);
    free(parent);
    return ways;
}

int main(void) {
    int n, m;
    static char target[60005];
    static int l[60005], r[60005];
    if (scanf("%d %d %60000s", &n, &m, target) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%lld\n", count_choices(target, m, l, r));
    return 0;
}
