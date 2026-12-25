#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* writes the real corners, anticlockwise from the smallest one, into rx and ry */
static int normal(int k, const long long* x, const long long* y, long long* rx, long long* ry) {
    long long* fx = (long long*)malloc(k * sizeof(long long));
    long long* fy = (long long*)malloc(k * sizeof(long long));
    int size = 0, low = 0;
    for (int i = 0; i < k; i++) {
        int h = (i + k - 1) % k, j = (i + 1) % k;
        long long turn = (x[i] - x[h]) * (y[j] - y[h]) - (y[i] - y[h]) * (x[j] - x[h]);
        if (turn != 0) {
            fx[size] = x[i];
            fy[size] = y[i];
            size++;
        }
    }
    for (int i = 1; i < size; i++) {
        if (fx[i] < fx[low] || (fx[i] == fx[low] && fy[i] < fy[low])) low = i;
    }
    int p = (low + size - 1) % size, r = (low + 1) % size;
    long long way = (fx[low] - fx[p]) * (fy[r] - fy[p]) - (fy[low] - fy[p]) * (fx[r] - fx[p]);
    int step = way > 0 ? 1 : size - 1;
    for (int i = 0; i < size; i++) {
        int at = (int)((low + (long long)i * step) % size);
        rx[i] = fx[at];
        ry[i] = fy[at];
    }
    free(fx);
    free(fy);
    return size;
}

/* The two lists of posts. Returns 1 if they describe the same plot, else 0. */
int same_land(int n, const long long* ax, const long long* ay, int m, const long long* bx, const long long* by) {
    long long* px = (long long*)malloc(n * sizeof(long long));
    long long* py = (long long*)malloc(n * sizeof(long long));
    long long* qx = (long long*)malloc(m * sizeof(long long));
    long long* qy = (long long*)malloc(m * sizeof(long long));
    int a = normal(n, ax, ay, px, py);
    int b = normal(m, bx, by, qx, qy);
    int same = a == b;
    for (int i = 0; same && i < a; i++) same = px[i] == qx[i] && py[i] == qy[i];
    free(px);
    free(py);
    free(qx);
    free(qy);
    return same;
}

int main(void) {
    int n, m;
    if (scanf("%d", &n) != 1) return 0;
    long long* ax = (long long*)malloc(n * sizeof(long long));
    long long* ay = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &ax[i], &ay[i]);
    scanf("%d", &m);
    long long* bx = (long long*)malloc(m * sizeof(long long));
    long long* by = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%lld %lld", &bx[i], &by[i]);
    puts(same_land(n, ax, ay, m, bx, by) ? "YES" : "NO");
    free(ax);
    free(ay);
    free(bx);
    free(by);
    return 0;
}
