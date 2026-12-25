#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long crates_sold(int n, int L, long long C, const long long* a, const long long* b) {
    long long* left = (long long*)calloc(n, sizeof(long long));
    int head = 0;
    long long stored = 0, sold = 0;
    for (int day = 0; day < n; day++) {
        left[day] = a[day];
        stored += a[day];
        long long want = b[day];
        while (want > 0 && head <= day) {
            long long take = want < left[head] ? want : left[head];
            left[head] -= take;
            want -= take;
            stored -= take;
            sold += take;
            if (left[head] == 0) head++;
        }
        int old = day - L + 1;  // viz: night
        if (old >= head) {
            stored -= left[old];
            head = old + 1;
        }
        while (stored > C) {
            long long cut = stored - C < left[head] ? stored - C : left[head];
            left[head] -= cut;
            stored -= cut;
            if (left[head] == 0) head++;
        }
    }
    free(left);
    return sold;
}

int main(void) {
    int n, L;
    long long C;
    if (scanf("%d %d %lld", &n, &L, &C) != 3) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    printf("%lld\n", crates_sold(n, L, C, a, b));
    return 0;
}
