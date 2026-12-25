#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return (p > q) - (p < q);
}

static int below(const int* t, int i) {
    int best = 0;
    for (i--; i > 0; i &= i - 1)
        if (t[i] > best) best = t[i];
    return best;
}

static void put(int* t, int size, int i, int length) {
    for (; i <= size; i += i & -i)
        if (t[i] < length) t[i] = length;
}

static int rank_of(const long long* values, int size, long long v) {
    int low = 0, high = size;
    while (low < high) {
        int mid = (low + high) / 2;
        if (values[mid] < v) low = mid + 1;
        else high = mid;
    }
    return low + 1;
}

/* a[0..n-1] are the sales. Returns the most days that can be picked. */
int longest_rise(int n, long long d, const long long* a) {
    long long* values = (long long*)malloc(2 * n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        values[2 * i] = a[i];
        values[2 * i + 1] = a[i] + d;
    }
    qsort(values, 2 * n, sizeof(long long), by_value);
    int size = 0;
    for (int i = 0; i < 2 * n; i++)
        if (size == 0 || values[size - 1] != values[i]) values[size++] = values[i];
    int* before = (int*)calloc(size + 1, sizeof(int));
    int* inside = (int*)calloc(size + 1, sizeof(int));
    int* after = (int*)calloc(size + 1, sizeof(int));
    int answer = 0;
    for (int i = 0; i < n; i++) {
        int low = rank_of(values, size, a[i]), high = rank_of(values, size, a[i] + d);
        int first = below(before, low) + 1;
        int second = below(before, high), other = below(inside, high);
        second = (second > other ? second : other) + 1;
        int third = below(inside, low);
        other = below(after, low);
        third = (third > other ? third : other) + 1;
        put(before, size, low, first);
        put(inside, size, high, second);
        put(after, size, low, third);
        if (first > answer) answer = first;
        if (second > answer) answer = second;
        if (third > answer) answer = third;
    }
    free(values);
    free(before);
    free(inside);
    free(after);
    return answer;
}

int main(void) {
    static long long a[100005];
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%d\n", longest_rise(n, d, a));
    return 0;
}
