#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger(int x, int y) { return x > y ? x : y; }

static int slide(const char* a, const char* b, int n, int m, int i, int j) {
    while (i + 8 <= n && j + 8 <= m && memcmp(a + i, b + j, 8) == 0) i += 8, j += 8;
    while (i < n && j < m && a[i] == b[j]) i++, j++;
    return i;
}

/* a has n letters and b has m. Returns the smallest cost, or -1 if it is above limit. */
int match_cost(const char* a, const char* b, int n, int m, int change, int open, int step, int limit) {
    int width = larger(0, (limit - open) / step);
    if (abs(n - m) > width) return -1;
    int mid = width + 1, cells = 2 * width + 3, goal = mid + n - m, answer = -1;
    size_t bytes = (size_t)(limit + 1) * cells * sizeof(int);
    int* all = (int*)malloc(bytes);
    int* in_a = (int*)malloc(bytes);
    int* in_b = (int*)malloc(bytes);
    memset(all, -1, bytes);
    memset(in_a, -1, bytes);
    memset(in_b, -1, bytes);
    for (int c = 0; c <= limit; c++) {
        int* row = all + (size_t)c * cells;
        if (c > 0) memcpy(row, row - cells, cells * sizeof(int));
        int reach = larger(0, c - open) / step;
        if (reach > width) reach = width;
        for (int at = mid - reach; at <= mid + reach; at++) {
            int d = at - mid, old = row[at], far = c == 0 ? 0 : old;
            if (c >= change) {
                int x = row[at - change * cells];
                if (x >= 0 && x >= far && x < n && x - d < m) far = x + 1;
            }
            if (c >= open + step) {
                const int* fresh = row - (open + step) * cells;
                int x = larger(fresh[at - 1], in_a[(size_t)(c - step) * cells + at - 1]);
                if (x >= 0 && x < n) {
                    in_a[(size_t)c * cells + at] = x + 1;
                    far = larger(far, x + 1);
                }
                x = larger(fresh[at + 1], in_b[(size_t)(c - step) * cells + at + 1]);
                if (x >= 0 && x - d <= m) {
                    in_b[(size_t)c * cells + at] = x;
                    far = larger(far, x);
                }
            }
            if (far > old) row[at] = slide(a, b, n, m, far, far - d);
        }
        if (row[goal] == n) {
            answer = c;
            break;
        }
    }
    free(all);
    free(in_a);
    free(in_b);
    return answer;
}

int main(void) {
    int n, m, change, open, step, limit;
    if (scanf("%d %d %d %d %d %d", &n, &m, &change, &open, &step, &limit) != 6) return 0;
    char* a = (char*)malloc(n + 1);
    char* b = (char*)malloc(m + 1);
    if (scanf("%s %s", a, b) != 2) return 0;
    printf("%d\n", match_cost(a, b, n, m, change, open, step, limit));
    free(a);
    free(b);
    return 0;
}
