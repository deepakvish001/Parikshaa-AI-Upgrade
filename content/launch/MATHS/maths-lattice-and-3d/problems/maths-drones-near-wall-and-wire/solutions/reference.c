#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

int first_above(const long long* sorted, int n, long long value) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (sorted[mid] <= value) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* drones holds 3 numbers per drone, queries holds {kind, d, r} per query. Write one count per query. */
void count_near(int n, const long long* drones, const long long* normal, const long long* wire,
                int q, const long long* queries, int* answer) {
    long long a = normal[0], b = normal[1], c = normal[2];
    long long ux = wire[3], uy = wire[4], uz = wire[5];
    long long* walls = (long long*)malloc(n * sizeof(long long));
    long long* ropes = (long long*)malloc(n * sizeof(long long));
    for (int m = 0; m < n; m++) {
        const long long* p = drones + 3 * m;
        walls[m] = a * p[0] + b * p[1] + c * p[2];
        long long i = p[0] - wire[0], j = p[1] - wire[1], k = p[2] - wire[2];
        long long s = j * uz - k * uy, t = k * ux - i * uz, w = i * uy - j * ux;
        ropes[m] = s * s + t * t + w * w;
    }
    qsort(walls, n, sizeof(long long), by_value);
    qsort(ropes, n, sizeof(long long), by_value);
    long long size_wall = a * a + b * b + c * c;
    long long size_wire = ux * ux + uy * uy + uz * uz;
    for (int m = 0; m < q; m++) {
        long long kind = queries[3 * m], d = queries[3 * m + 1], r = queries[3 * m + 2];
        if (kind == 1) {
            long long limit = r * r * size_wall;
            long long reach = (long long)sqrtl((long double)limit);
            while (reach * reach > limit) reach--;
            while ((reach + 1) * (reach + 1) <= limit) reach++;
            answer[m] = first_above(walls, n, d + reach) - first_above(walls, n, d - reach - 1);
        } else {
            answer[m] = first_above(ropes, n, r * r * size_wire);
        }
    }
    free(walls);
    free(ropes);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long normal[3], wire[6];
    for (int i = 0; i < 3; i++) scanf("%lld", &normal[i]);
    for (int i = 0; i < 6; i++) scanf("%lld", &wire[i]);
    long long* drones = (long long*)malloc(3 * n * sizeof(long long));
    long long* queries = (long long*)calloc(3 * q, sizeof(long long));
    for (int i = 0; i < 3 * n; i++) scanf("%lld", &drones[i]);
    for (int i = 0; i < q; i++) {
        scanf("%lld", &queries[3 * i]);
        if (queries[3 * i] == 1) scanf("%lld", &queries[3 * i + 1]);
        scanf("%lld", &queries[3 * i + 2]);
    }
    int* answer = (int*)malloc(q * sizeof(int));
    count_near(n, drones, normal, wire, q, queries, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    free(drones);
    free(queries);
    free(answer);
    return 0;
}
