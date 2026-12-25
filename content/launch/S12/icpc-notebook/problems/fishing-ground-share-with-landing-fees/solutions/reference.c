#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h holds 4 numbers a harbour: x, y, f, own. Return the area that goes to our harbours. */
double coop_area(int W, int H, int n, const long long* h) {
    double total = 0;
    static double one[2][700], two[2][700];
    for (int i = 0; i < n; i++) {
        long long x = h[4 * i], y = h[4 * i + 1], f = h[4 * i + 2];
        if (!h[4 * i + 3]) continue;
        double *px = one[0], *py = one[1], *kx = two[0], *ky = two[1];
        int m = 4;
        px[0] = 0; py[0] = 0; px[1] = W; py[1] = 0; px[2] = W; py[2] = H; px[3] = 0; py[3] = H;
        for (int j = 0; j < n && m > 0; j++) {
            if (j == i) continue;
            long long u = h[4 * j], v = h[4 * j + 1], g = h[4 * j + 2];
            double a = 2 * (u - x), b = 2 * (v - y);
            double c = u * u + v * v + g - x * x - y * y - f;
            int size = 0;
            for (int k = 0; k < m; k++) {
                int r = (k + 1) % m;
                double s = a * px[k] + b * py[k] - c;
                double t = a * px[r] + b * py[r] - c;
                if (s <= 0) { kx[size] = px[k]; ky[size] = py[k]; size++; }
                if (s * t < 0) {
                    double z = s / (s - t);
                    kx[size] = px[k] + (px[r] - px[k]) * z;
                    ky[size] = py[k] + (py[r] - py[k]) * z;
                    size++;
                }
            }
            double* swap = px; px = kx; kx = swap;
            swap = py; py = ky; ky = swap;
            m = size;
        }
        double area = 0;
        for (int k = 0; k < m; k++) {
            int r = (k + 1) % m;
            area += px[k] * py[r] - px[r] * py[k];
        }
        total += (area < 0 ? -area : area) / 2;
    }
    return total;
}

int main(void) {
    int W, H, n;
    if (scanf("%d %d %d", &W, &H, &n) != 3) return 0;
    long long* h = (long long*)malloc(4 * n * sizeof(long long));
    for (int i = 0; i < 4 * n; i++) scanf("%lld", &h[i]);
    printf("%.9f\n", coop_area(W, H, n, h));
    free(h);
    return 0;
}
