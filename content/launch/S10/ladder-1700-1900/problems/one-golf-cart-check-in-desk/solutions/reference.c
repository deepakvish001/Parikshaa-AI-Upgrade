#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int a, b; } Person;

int by_walk(const void* x, const void* y) {
    return ((const Person*)y)->b - ((const Person*)x)->b;
}

long long last_arrival(int n, const int* a, const int* b) {
    Person* p = (Person*)malloc(n * sizeof(Person));
    long long* reach = (long long*)malloc(n * sizeof(long long));
    long long* after = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        p[i].a = a[i];
        p[i].b = b[i];
    }
    qsort(p, n, sizeof(Person), by_walk);
    long long clock = 0;
    for (int j = 0; j < n; j++) {
        clock += p[j].a;
        reach[j] = clock + p[j].b;
    }
    for (int j = n - 1; j >= 0; j--) after[j] = after[j + 1] > reach[j] ? after[j + 1] : reach[j];
    long long best = -1, before = 0;
    for (int j = 0; j < n; j++) {
        long long last = clock > before ? clock : before;
        if (after[j + 1] - p[j].a > last) last = after[j + 1] - p[j].a;
        if (best < 0 || last < best) best = last;
        if (reach[j] > before) before = reach[j];
    }
    free(p);
    free(reach);
    free(after);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", last_arrival(n, a, b));
    return 0;
}
