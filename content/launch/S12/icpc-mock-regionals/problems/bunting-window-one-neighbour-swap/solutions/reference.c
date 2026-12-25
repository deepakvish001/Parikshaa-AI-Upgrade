#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* z_values(const char* w, int len) {
    int* z = (int*)calloc(len, sizeof(int));
    int left = 0, right = 0;
    for (int i = 1; i < len; i++) {
        int k = 0;
        if (i < right) k = right - i < z[i - left] ? right - i : z[i - left];
        while (i + k < len && w[k] == w[i + k]) k++;
        z[i] = k;
        if (i + k > right) { left = i; right = i + k; }
    }
    return z;
}

/* Returns the number of starts where the piece equals p after at most one neighbour swap. */
int count_places(const char* s, const char* p) {
    int n = strlen(s), m = strlen(p), len = n + m + 1;
    char* u = (char*)malloc(len + 1);
    char* v = (char*)malloc(len + 1);
    memcpy(u, p, m);
    u[m] = '#';
    memcpy(u + m + 1, s, n);
    for (int i = 0; i < m; i++) v[i] = p[m - 1 - i];
    v[m] = '#';
    for (int i = 0; i < n; i++) v[m + 1 + i] = s[n - 1 - i];
    int* front = z_values(u, len);
    int* back = z_values(v, len);
    int total = 0;
    for (int i = 0; i + m <= n; i++) {
        int a = front[m + 1 + i];
        int b = back[m + 1 + n - m - i];
        int good = a == m;
        if (!good && a + 1 < m && b >= m - a - 2) good = s[i + a] == p[a + 1] && s[i + a + 1] == p[a];
        total += good;
    }
    free(u);
    free(v);
    free(front);
    free(back);
    return total;
}

int main(void) {
    static char s[200005], p[200005];
    if (scanf("%200000s %200000s", s, p) != 2) return 0;
    printf("%d\n", count_places(s, p));
    return 0;
}
