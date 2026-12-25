#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long total[1 << 18], top[1 << 18];
static int tree_size;

static void add(int day, long long change) {
    int p = day + tree_size;
    total[p] += change;
    top[p] = total[p] > 0 ? total[p] : 0;
    for (p /= 2; p >= 1; p /= 2) {
        long long other = total[2 * p] + top[2 * p + 1];
        total[p] = total[2 * p] + total[2 * p + 1];
        top[p] = top[2 * p] > other ? top[2 * p] : other;
    }
}

/* Drill j (0 <= j < n) belongs to company owner[j] and runs from a[j] to b[j]. Returns the largest value. */
long long best_visit(int days, long long fee, int m, const long long* w, int n, const int* owner, const int* a, const int* b) {
    tree_size = 1;
    while (tree_size < days + 2) tree_size *= 2;
    int* head = (int*)malloc((days + 1) * sizeof(int));
    int* link = (int*)malloc((n + 1) * sizeof(int));
    int* first = (int*)malloc(m * sizeof(int));
    int* second = (int*)malloc(m * sizeof(int));
    for (int d = 0; d <= days; d++) head[d] = -1;
    for (int j = 0; j < n; j++) {
        link[j] = head[a[j]];
        head[a[j]] = j;
    }
    for (int c = 0; c < m; c++) first[c] = second[c] = days + 1;
    long long best = 0;
    for (int left = days; left >= 1; left--) {
        add(left, -fee);
        for (int j = head[left]; j >= 0; j = link[j]) {
            int c = owner[j], end = b[j], r1 = first[c], r2 = second[c];
            if (end < r1) {
                add(end, w[c]);
                add(r1, -2 * w[c]);
                add(r2, w[c]);
                second[c] = r1;
                first[c] = end;
            } else if (end < r2) {
                add(end, -w[c]);
                add(r2, w[c]);
                second[c] = end;
            }
        }
        if (top[1] > best) best = top[1];
    }
    free(head);
    free(link);
    free(first);
    free(second);
    return best;
}

int main(void) {
    int days, m, n = 0;
    long long fee;
    if (scanf("%d %lld %d", &days, &fee, &m) != 3) return 0;
    static long long w[75001];
    static int owner[75001], a[75001], b[75001];
    for (int c = 0; c < m; c++) {
        int k;
        scanf("%lld %d", &w[c], &k);
        while (k--) {
            owner[n] = c;
            scanf("%d %d", &a[n], &b[n]);
            n++;
        }
    }
    printf("%lld\n", best_visit(days, fee, m, w, n, owner, a, b));
    return 0;
}
