#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the post numbers of the halts into route and returns how many; 0 when there is no route. */
int best_route(int n, const int* h, int* route) {
    if (n > 1 && h[0] >= h[n - 1]) return 0;
    int* reach = (int*)calloc(n, sizeof(int));
    int* ends = (int*)malloc(n * sizeof(int));
    ends[0] = -h[n - 1];
    int size = 1;
    reach[n - 1] = 1;
    for (int i = n - 2; i >= 0; i--) {
        if (h[i] >= h[n - 1]) continue;
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ends[mid] < -h[i]) lo = mid + 1;
            else hi = mid;
        }
        ends[lo] = -h[i];
        if (lo == size) size++;
        reach[i] = lo + 1;
    }
    int count = 1, need = reach[0] - 1, last = h[0];
    route[0] = 1;
    for (int i = 1; i < n; i++) {
        if (reach[i] == need && h[i] > last) {
            route[count++] = i + 1;
            need--;
            last = h[i];
        }
    }
    free(reach);
    free(ends);
    return count;
}

int main(void) {
    int n;
    static int h[100005], route[100005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    int count = best_route(n, h, route);
    if (count == 0) {
        printf("-1\n");
    } else {
        printf("%d\n", count);
        for (int i = 0; i < count; i++) printf("%d ", route[i]);
        printf("\n");
    }
    return 0;
}
