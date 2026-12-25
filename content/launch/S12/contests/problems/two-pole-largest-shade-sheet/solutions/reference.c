#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long best_value;

static void solve(const long long* x, const long long* h, const int* L, const int* R, int a, int b, int c, int d) {
    if (a > b) return;
    int mid = (a + b) / 2, i = L[mid], pick = c;
    long long top = -4000000000000000000LL;
    for (int k = c; k <= d; k++) {
        int j = R[k];
        long long value = (h[i] + h[j]) * (x[j] - x[i]);
        if (value > top) { top = value; pick = k; }
    }
    if (top > best_value) best_value = top;
    solve(x, h, L, R, a, mid - 1, c, pick);
    solve(x, h, L, R, mid + 1, b, pick, d);
}

long long best_sheet(int n, const long long* x, const long long* h) {
    int* L = (int*)calloc(n, sizeof(int));
    int* stack = (int*)calloc(n, sizeof(int));
    int* R = (int*)calloc(n, sizeof(int));
    int nl = 1, nr = 1;
    stack[0] = n - 1;
    for (int i = 1; i < n; i++) if (h[i] > h[L[nl - 1]]) L[nl++] = i;
    for (int j = n - 2; j >= 0; j--) if (h[j] > h[stack[nr - 1]]) stack[nr++] = j;
    for (int k = 0; k < nr; k++) R[k] = stack[nr - 1 - k];
    best_value = 0;
    solve(x, h, L, R, 0, nl - 1, 0, nr - 1);
    free(L);
    free(stack);
    free(R);
    return best_value;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)calloc(n, sizeof(long long));
    long long* h = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    printf("%lld\n", best_sheet(n, x, h));
    free(x);
    free(h);
    return 0;
}
