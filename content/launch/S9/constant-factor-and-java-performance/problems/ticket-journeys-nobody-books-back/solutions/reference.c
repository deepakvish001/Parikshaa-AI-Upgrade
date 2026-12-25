#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) { long long a = *(const long long*)x, b = *(const long long*)y; return (a > b) - (a < b); }
/* Writes the number of lonely bookings and of two-way pairs. */
void one_way_bookings(int n, const int* src, const int* dst, int* lonely, int* two_way) {
    long long* booked = (long long*)malloc(n * sizeof(long long));
    long long* both = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) booked[i] = ((long long)src[i] << 30) | dst[i];
    qsort(booked, n, sizeof(long long), by_value);
    int size = 0;
    *lonely = 0;
    *two_way = 0;
    for (int i = 0; i < n; i++) {
        long long a = src[i], b = dst[i], back = (b << 30) | a;
        if (bsearch(&back, booked, n, sizeof(long long), by_value))
            both[size++] = a < b ? (a << 30) | b : (b << 30) | a;
        else
            (*lonely)++;
    }
    qsort(both, size, sizeof(long long), by_value);
    for (int i = 0; i < size; i++)
        if (i == 0 || both[i] != both[i - 1]) (*two_way)++;
    free(booked);
    free(both);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* src = (int*)malloc(n * sizeof(int));
    int* dst = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &src[i], &dst[i]);
    int lonely, two_way;
    one_way_bookings(n, src, dst, &lonely, &two_way);
    printf("%d %d\n", lonely, two_way);
    free(src);
    free(dst);
    return 0;
}
