#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_root(int* parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

/* reports[3*i..] are u, v, c. Writes one answer for each report into answers. */
void after_reports(int n, int q, const int* reports, long long* answers) {
    const int** kept = (const int**)malloc((n + 1) * sizeof(int*));
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int size = 0;
    for (int k = 0; k < q; k++) {
        const int* road = reports + 3 * k;
        int at = size;
        while (at > 0 && kept[at - 1][2] > road[2]) {
            kept[at] = kept[at - 1];
            at--;
        }
        kept[at] = road;
        size++;
        for (int i = 0; i <= n; i++) parent[i] = i;
        int chosen = 0;
        long long total = 0;
        for (int i = 0; i < size; i++) {
            const int* e = kept[i];
            int a = find_root(parent, e[0]), b = find_root(parent, e[1]);
            if (a != b) {
                parent[a] = b;
                total += e[2];
                kept[chosen++] = e;
            }
        }
        size = chosen;
        answers[k] = size == n - 1 ? total : -1;
    }
    free(kept);
    free(parent);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* reports = (int*)malloc(3 * q * sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &reports[i]);
    long long* answers = (long long*)malloc(q * sizeof(long long));
    after_reports(n, q, reports, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    free(reports);
    free(answers);
    return 0;
}
