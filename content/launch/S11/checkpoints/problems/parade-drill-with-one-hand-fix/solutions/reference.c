#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns how many cadets can be set by hand and writes the smallest of them (0 if none). */
int count_cadets(int n, long long m, const long long* a, const long long* b, int* smallest) {
    long long total = 0, weighted = 0;
    for (int i = 1; i <= n; i++) {
        long long gap = b[i - 1] - a[i - 1];
        total = ((total + gap) % m + m) % m;
        weighted = ((weighted + i * gap) % m + m) % m;
    }
    int found = 0;
    *smallest = 0;
    for (int i = 1; i <= n; i++) {
        if (i * total % m == weighted) {
            found++;
            if (*smallest == 0) *smallest = i;
        }
    }
    return found;
}

int main(void) {
    int n;
    long long m;
    if (scanf("%d %lld", &n, &m) != 2) return 0;
    long long* a = (long long*)malloc(sizeof(long long) * n);
    long long* b = (long long*)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    int first;
    int found = count_cadets(n, m, a, b, &first);
    printf("%d %d\n", found, first);
    free(a);
    free(b);
    return 0;
}
