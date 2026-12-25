#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353

static int power_mod(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % P)
        if (e & 1) r = r * b % P;
    return (int)r;
}

static void ntt(int* a, int n, int back) {
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) { int t = a[i]; a[i] = a[j]; a[j] = t; }
    }
    int* w = (int*)malloc((n / 2 + 1) * sizeof(int));
    for (int half = 1; half < n; half *= 2) {
        long long step = power_mod(3, (P - 1) / (2 * half));
        if (back) step = power_mod(step, P - 2);
        w[0] = 1;
        for (int i = 1; i < half; i++) w[i] = (int)(w[i - 1] * step % P);
        for (int s = 0; s < n; s += 2 * half)
            for (int i = 0; i < half; i++) {
                int u = a[s + i], v = (int)((long long)a[s + half + i] * w[i] % P);
                a[s + i] = u >= P - v ? u - (P - v) : u + v;
                a[s + half + i] = u >= v ? u - v : u - v + P;
            }
    }
    free(w);
}

/* returns a new array of na + nb - 1 values; na and nb are at least 1 */
static int* multiply(const int* x, int na, const int* y, int nb) {
    int out = na + nb - 1, n = 1;
    if (na <= 40 || nb <= 40) {
        int* small = (int*)calloc(out, sizeof(int));
        for (int i = 0; i < na; i++)
            for (int j = 0; j < nb; j++) small[i + j] = (int)((small[i + j] + (long long)x[i] * y[j]) % P);
        return small;
    }
    while (n < out) n *= 2;
    int* a = (int*)calloc(n, sizeof(int));
    int* b = (int*)calloc(n, sizeof(int));
    memcpy(a, x, na * sizeof(int));
    memcpy(b, y, nb * sizeof(int));
    ntt(a, n, 0);
    ntt(b, n, 0);
    long long scale = power_mod(n, P - 2);
    for (int i = 0; i < n; i++) a[i] = (int)((long long)a[i] * b[i] % P * scale % P);
    ntt(a, n, 1);
    free(b);
    return a;
}

/* a has na terms and b has nb terms: the two polynomials of a group */
static void solve_range(const int* d, int** w, int low, int high, int** a, int* na, int** b, int* nb) {
    if (high - low == 1) {
        *na = d[low] + 1;
        *nb = 2 * d[low] + 1;
        *a = (int*)malloc(*na * sizeof(int));
        *b = (int*)calloc(*nb, sizeof(int));
        for (int r = 0; r <= d[low]; r++) {
            (*a)[r] = w[low][r];
            (*b)[2 * r] = w[low][r];
        }
        return;
    }
    int mid = (low + high) / 2;
    int *a1, *a2, *b1, *b2, na1, na2, nb1, nb2;
    solve_range(d, w, low, mid, &a1, &na1, &b1, &nb1);
    solve_range(d, w, mid, high, &a2, &na2, &b2, &nb2);
    int* left = multiply(b1, nb1, a2, na2);
    int* right = multiply(a1, na1, b2, nb2);
    int nl = nb1 + na2 - 1, nr = na1 + nb2 - 1;
    if (nl < nr) {
        int* t = left;
        left = right;
        right = t;
        int s = nl;
        nl = nr;
        nr = s;
    }
    for (int i = 0; i < nr; i++) left[i] = (left[i] + right[i]) % P;
    *a = multiply(a1, na1, a2, na2);
    *na = na1 + na2 - 1;
    *b = left;
    *nb = nl;
    free(right);
    free(a1);
    free(a2);
    free(b1);
    free(b2);
}

/* w[i][r] is the number of ways player i scores r runs, 0 <= r <= d[i]. */
void captain_totals(int n, const int* d, int** w, int* out) {
    int *a, *b, na, nb;
    solve_range(d, w, 0, n, &a, &na, &b, &nb);
    memcpy(out, b, nb * sizeof(int));
    free(a);
    free(b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* d = (int*)malloc(n * sizeof(int));
    int** w = (int**)malloc(n * sizeof(int*));
    int total = 0, biggest = 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &d[i]);
        w[i] = (int*)malloc((d[i] + 1) * sizeof(int));
        for (int r = 0; r <= d[i]; r++) scanf("%d", &w[i][r]);
        total += d[i];
        if (d[i] > biggest) biggest = d[i];
    }
    int size = total + biggest + 1;
    int* out = (int*)calloc(size, sizeof(int));
    captain_totals(n, d, w, out);
    for (int i = 0; i < size; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}
