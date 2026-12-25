#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

/* Notice i is (a[i], b[i]). Write the number of pairs after notice i into answers[i]. */
void pair_counts(int n, int m, const int* a, const int* b, long long* answers) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    long long* size = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    long long pairs = 0;
    for (int i = 0; i < m; i++) {
        int ra = root(parent, a[i]), rb = root(parent, b[i]);
        if (ra != rb) {
            if (size[ra] < size[rb]) {
                int hold = ra;
                ra = rb;
                rb = hold;
            }
            pairs += size[ra] * size[rb];
            parent[rb] = ra;
            size[ra] += size[rb];
        }
        answers[i] = pairs;
    }
    free(parent);
    free(size);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    long long* answers = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    pair_counts(n, m, a, b, answers);
    for (int i = 0; i < m; i++) printf("%lld\n", answers[i]);
    free(a);
    free(b);
    free(answers);
    return 0;
}
