#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the value after match i in answer[i]. */
void best_streaks(int n, const int* points, long long fee, long long* answer) {
    long long plain = 0, shielded = -1000000000000000000LL;
    for (int i = 0; i < n; i++) {
        long long p = points[i];
        long long was_plain = plain, was_shielded = shielded;
        plain = was_plain + p > p ? was_plain + p : p;
        long long fresh = (was_plain > 0 ? was_plain : 0) - fee;
        shielded = was_shielded + p > fresh ? was_shielded + p : fresh;
        answer[i] = plain > shielded ? plain : shielded;
    }
}

int main(void) {
    int n;
    long long fee;
    if (scanf("%d %lld", &n, &fee) != 2) return 0;
    int* points = (int*)malloc(n * sizeof(int));
    long long* answer = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &points[i]);
    best_streaks(n, points, fee, answer);
    for (int i = 0; i < n; i++) printf("%lld ", answer[i]);
    printf("\n");
    return 0;
}
