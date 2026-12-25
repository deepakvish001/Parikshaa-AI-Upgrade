#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long cost(long long x, const int* pos, const int* reach, const int* rate, int n) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long far = llabs(x - pos[i]) - reach[i];
        if (far > 0) total += rate[i] * far;
    }
    return total;
}

/* Returns the length of the affordable positions, or -1. */
double good_stretch(const int* pos, const int* reach, const int* rate, int n, long long budget) {
    long long slope = 0;
    for (int i = 0; i < n; i++) slope += rate[i];
    long long edge = 2000000;
    long long low = -edge, high = edge;
    while (low < high) {
        long long mid = (low + high) >> 1;
        if (cost(mid + 1, pos, reach, rate, n) >= cost(mid, pos, reach, rate, n)) high = mid;
        else low = mid + 1;
    }
    long long best = low;
    if (cost(best, pos, reach, rate, n) > budget) return -1;
    double ends[2];
    for (int k = 0; k < 2; k++) {
        int side = k == 0 ? -1 : 1;
        long long far = side * edge;
        long long f = cost(far, pos, reach, rate, n);
        if (f <= budget) {
            ends[k] = far + side * (double)(budget - f) / slope;
            continue;
        }
        long long inside = best, outside = far;
        while (llabs(outside - inside) > 1) {
            long long mid = (inside + outside) / 2;
            if (cost(mid, pos, reach, rate, n) <= budget) inside = mid;
            else outside = mid;
        }
        long long a = cost(inside, pos, reach, rate, n), b = cost(outside, pos, reach, rate, n);
        ends[k] = inside + side * (double)(budget - a) / (b - a);
    }
    return ends[1] - ends[0];
}

int main(void) {
    int n;
    long long budget;
    if (scanf("%d %lld", &n, &budget) != 2) return 0;
    int* pos = (int*)malloc(n * sizeof(int));
    int* reach = (int*)malloc(n * sizeof(int));
    int* rate = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &pos[i], &reach[i], &rate[i]);
    double answer = good_stretch(pos, reach, rate, n, budget);
    if (answer == -1) printf("-1\n");
    else printf("%.9f\n", answer);
    free(pos);
    free(reach);
    free(rate);
    return 0;
}
