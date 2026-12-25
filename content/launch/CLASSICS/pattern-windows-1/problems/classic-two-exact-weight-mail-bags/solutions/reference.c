#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest total length of two blocks of sum t with no common parcel, or -1. */
int two_bags(int n, const int* w, int t) {
    int none = n + 1;
    int* best = (int*)malloc((size_t)n * sizeof(int));
    int left = 0, total = 0, answer = none * 2, shortest = none;
    for (int right = 0; right < n; right++) {
        total += w[right];
        while (total > t) total -= w[left++];
        if (total == t) {
            int length = right - left + 1;
            if (left > 0 && length + best[left - 1] < answer) answer = length + best[left - 1];
            if (length < shortest) shortest = length;
        }
        best[right] = shortest;
    }
    free(best);
    return answer <= n ? answer : -1;
}

static int weights[100005];

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &weights[i]);
    printf("%d\n", two_bags(n, weights, t));
    return 0;
}
