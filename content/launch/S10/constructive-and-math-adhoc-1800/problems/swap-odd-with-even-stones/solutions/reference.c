#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[1..n] is the row. Writes the swaps into first[] and second[] and returns how many. */
int sort_stones(int n, const int* a, int* first, int* second) {
    int* after = (int*)calloc(n + 1, sizeof(int));
    int* before = (int*)calloc(n + 1, sizeof(int));
    int* odd_only = (int*)calloc(n + 1, sizeof(int));
    int* even_only = (int*)calloc(n + 1, sizeof(int));
    char* seen = (char*)calloc(n + 1, 1);
    char* done = (char*)calloc(n + 1, 1);
    int odd_count = 0, even_count = 0, m = 0;
    for (int slot = 1; slot <= n; slot++) {
        after[slot] = a[slot];
        before[a[slot]] = slot;
    }
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int odds = 0, size = 0;
        for (int x = start; !seen[x]; x = after[x]) {
            seen[x] = 1;
            odds += x % 2;
            size++;
        }
        if (size > 1 && odds == size) odd_only[odd_count++] = start;
        if (size > 1 && odds == 0) even_only[even_count++] = start;
    }
    for (int i = 0; i < odd_count || i < even_count; i++) {
        int u = i < odd_count ? odd_only[i] : even_only[i];
        int v = i < odd_count ? (i < even_count ? even_only[i] : 2) : 1;
        int p = before[u], r = before[v];
        first[m] = p;
        second[m++] = r;
        after[p] = v;
        after[r] = u;
        before[v] = p;
        before[u] = r;
    }
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        int cnt[2] = {0, 0};
        for (int x = start; !done[x]; x = after[x]) {
            done[x] = 1;
            cnt[x % 2]++;
        }
        int y = start, size = cnt[0] + cnt[1];
        while (size > 1) {
            int x = before[y];
            if (size == 2 || (x % 2 != y % 2 && cnt[x % 2] >= 2)) {
                int w = before[x];
                first[m] = w;
                second[m++] = x;
                after[w] = y;
                before[y] = w;
                cnt[x % 2]--;
                size--;
            } else {
                y = x;
            }
        }
    }
    free(after); free(before); free(odd_only); free(even_only); free(seen); free(done);
    return m;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    int* first = (int*)calloc(2 * n + 1, sizeof(int));
    int* second = (int*)calloc(2 * n + 1, sizeof(int));
    int m = sort_stones(n, a, first, second);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) printf("%d %d\n", first[i], second[i]);
    free(a); free(first); free(second);
    return 0;
}
