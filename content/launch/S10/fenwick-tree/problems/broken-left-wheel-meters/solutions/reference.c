#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void put(int n, int* value, long long* tree, unsigned char* live, int i, int x) {
    int delta = x - value[i];
    value[i] = x;
    live[i] = x != 0;
    for (; i <= n; i += i & -i) tree[i] += delta;
}

static long long prefix(const long long* tree, int i) {
    long long total = 0;
    for (; i; i &= i - 1) total += tree[i];
    return total;
}

/* Message k is (type[k], a[k], b[k]). Write the sums of type 3 in out and return how many. */
int wheel_totals(int n, const int* reading, int q, const int* type, const int* a, const int* b, long long* out) {
    int* value = (int*)calloc(n + 1, sizeof(int));
    long long* tree = (long long*)calloc(n + 1, sizeof(long long));
    unsigned char* live = (unsigned char*)calloc(n + 2, 1);
    for (int i = 1; i <= n; i++) put(n, value, tree, live, i, reading[i - 1]);
    int m = 0;
    for (int k = 0; k < q; k++) {
        if (type[k] == 1) {
            int i = a[k];
            while (i <= b[k]) {
                unsigned char* found = (unsigned char*)memchr(live + i, 1, b[k] - i + 1);
                if (!found) break;
                i = (int)(found - live);
                int p = 1;
                while (p <= value[i] / 10) p *= 10;
                put(n, value, tree, live, i, value[i] % p);
                i++;
            }
        } else if (type[k] == 2) {
            put(n, value, tree, live, a[k], b[k]);
        } else {
            out[m++] = prefix(tree, b[k]) - prefix(tree, a[k] - 1);
        }
    }
    free(value);
    free(tree);
    free(live);
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* reading = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &reading[i]);
    int* type = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d %d", &type[k], &a[k], &b[k]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    int m = wheel_totals(n, reading, q, type, a, b, out);
    for (int k = 0; k < m; k++) printf("%lld ", out[k]);
    printf("\n");
    return 0;
}
