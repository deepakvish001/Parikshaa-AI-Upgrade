#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* goal j + m is goal j one round later */
static long long goal_at(const int* q, long long j, int m, int n) {
    long long round = j >= 0 ? j / m : -((-j + m - 1) / m);
    return q[j - round * m] + round * n;
}

/* p and q are the squares of the m pieces in s and t */
static long long solve_board(const char* s, const char* t, int n, const int* p, const int* q, int m, int* fail,
                             char* fits, int* border) {
    int is_free = 0, any = 0, diff = 0;
    for (int k = 0; k < m; k++) {
        int gap = k + 1 < m ? p[k + 1] - p[k] : p[0] + n - p[k];
        if (gap >= 3) is_free = 1;
    }
    if (!is_free) return -1;
    for (int i = 1, k = 0; i < m; i++) {
        while (k && (p[i] - p[k]) % 2 != 0) k = fail[k - 1];
        if ((p[i] - p[k]) % 2 == 0) k++;
        fail[i] = k;
    }
    for (int i = 0, k = 0; i < 3 * m - 1; i++) {
        int v = (int)(goal_at(q, i, m, n) % 2);
        while (k && (k == m || v != p[k] % 2)) k = fail[k - 1];
        if (v == p[k] % 2) k++;
        if (k == m) {
            fits[i - m + 1] = 1;
            any = 1;
            if (m == 1) k = 0;
        }
    }
    if (!any) return -1;
    for (int i = 0; i < n; i++) {
        diff += s[i] - t[i];
        border[i] = diff;
    }
    qsort(border, n, sizeof(int), by_value);
    int middle = -border[n / 2];
    long long best = -1;
    for (int step = 1; step >= -1; step -= 2) {
        int r = middle;
        while (!fits[((r % (2 * m)) + 2 * m) % (2 * m)]) r += step;
        long long cost = 0;
        for (int k = 0; k < m; k++) cost += llabs(p[k] - goal_at(q, k + r, m, n));
        cost /= 2;
        if (best < 0 || cost < best) best = cost;
    }
    return best;
}

/* s and t have the letters 0 and 1. Returns the fewest slides, or -1. */
long long fewest_slides(const char* s, const char* t) {
    if (strcmp(s, t) == 0) return 0;
    int n = (int)strlen(s), m = 0, other = 0;
    int* p = (int*)malloc(n * sizeof(int));
    int* q = (int*)malloc(n * sizeof(int));
    int* fail = (int*)calloc(n, sizeof(int));
    int* border = (int*)malloc(n * sizeof(int));
    char* fits = (char*)calloc(2 * n, 1);
    for (int i = 0; i < n; i++) {
        if (s[i] == '1') p[m++] = i;
        if (t[i] == '1') q[other++] = i;
    }
    long long answer = m != other ? -1 : solve_board(s, t, n, p, q, m, fail, fits, border);
    free(p);
    free(q);
    free(fail);
    free(border);
    free(fits);
    return answer;
}

int main(void) {
    int boards;
    if (scanf("%d", &boards) != 1) return 0;
    static char s[300005], t[300005];
    while (boards--) {
        if (scanf("%300001s %300001s", s, t) != 2) return 0;
        printf("%lld\n", fewest_slides(s, t));
    }
    return 0;
}
