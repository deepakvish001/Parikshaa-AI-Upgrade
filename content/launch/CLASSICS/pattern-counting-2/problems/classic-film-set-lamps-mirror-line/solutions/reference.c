#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_point(const void* a, const void* b) {
    const int* p = (const int*)a;
    const int* q = (const int*)b;
    if (p[0] != q[0]) return p[0] < q[0] ? -1 : 1;
    if (p[1] != q[1]) return p[1] < q[1] ? -1 : 1;
    return 0;
}

/* points[i][0] is x and points[i][1] is y. Returns 1 or 0. You may reorder points. */
int is_mirrored(int n, int points[][2]) {
    qsort(points, n, sizeof(points[0]), by_point);
    int sum = points[0][0] + points[n - 1][0];
    for (int i = 0; i < n; i++) {
        int want[2] = {sum - points[i][0], points[i][1]};
        if (!bsearch(want, points, n, sizeof(points[0]), by_point)) return 0;
    }
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int (*points)[2] = malloc(n * sizeof(*points));
    for (int i = 0; i < n; i++) scanf("%d %d", &points[i][0], &points[i][1]);
    puts(is_mirrored(n, points) ? "YES" : "NO");
    free(points);
    return 0;
}
