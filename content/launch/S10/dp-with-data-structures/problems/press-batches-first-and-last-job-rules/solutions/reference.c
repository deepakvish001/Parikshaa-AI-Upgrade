#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i], b[i] belong to job i (1-based, index 0 is unused). Returns the count modulo 1000000007. */
int count_batchings(int n, const int* a, const int* b) {
    const long long mod = 1000000007;
    long long* tree = (long long*)calloc(n + 2, sizeof(long long));
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* link = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    ways[0] = 1;
    if (a[1] <= n) {
        link[0] = -1;
        head[a[1]] = 0;
    }
    for (int i = 1; i <= n; i++) {
        for (int j = head[i]; j >= 0; j = link[j])
            for (int k = j + 1; k <= n + 1; k += k & -k) tree[k] = (tree[k] + ways[j]) % mod;
        long long total = 0;
        for (int k = i; k > 0; k &= k - 1) total += tree[k];
        for (int k = i - b[i] > 0 ? i - b[i] : 0; k > 0; k &= k - 1) total -= tree[k];
        ways[i] = (total % mod + mod) % mod;
        if (i < n && i + a[i + 1] <= n) {
            link[i] = head[i + a[i + 1]];
            head[i + a[i + 1]] = i;
        }
    }
    int result = (int)ways[n];
    free(tree);
    free(ways);
    free(head);
    free(link);
    return result;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n + 1, sizeof(int));
    int* b = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &b[i]);
    printf("%d\n", count_batchings(n, a, b));
    free(a);
    free(b);
    return 0;
}
