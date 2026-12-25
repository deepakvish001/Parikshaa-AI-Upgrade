#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_place(const void* x, const void* y) {
    const int* a = (const int*)x;
    const int* b = (const int*)y;
    for (int k = 0; k < 3; k++)
        if (a[k] != b[k]) return a[k] < b[k] ? -1 : 1;
    return 0;
}

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

/* rides holds s, p, e, q, f for each of the n bookings, one after another. */
long long best_earnings(int n, const int* rides) {
    int (*marks)[4] = malloc(2 * n * sizeof(*marks));
    int* keys = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        int s = rides[5 * i], p = rides[5 * i + 1], e = rides[5 * i + 2], q = rides[5 * i + 3];
        marks[2 * i][0] = s - p; marks[2 * i][1] = s + p; marks[2 * i][2] = 1; marks[2 * i][3] = i;
        marks[2 * i + 1][0] = e - q; marks[2 * i + 1][1] = e + q; marks[2 * i + 1][2] = 0; marks[2 * i + 1][3] = i;
        keys[i] = e + q;
    }
    qsort(marks, 2 * n, sizeof(*marks), by_place);
    qsort(keys, n, sizeof(int), by_value);
    long long* tree = (long long*)calloc(n + 1, sizeof(long long));
    long long* total = (long long*)calloc(n, sizeof(long long));
    long long answer = 0;
    for (int m = 0; m < 2 * n; m++) {
        int second = marks[m][1], is_start = marks[m][2], i = marks[m][3];
        int want = is_start ? second + 1 : second;
        int low = 0, high = n;
        while (low < high) {
            int mid = (low + high) / 2;
            if (keys[mid] < want) low = mid + 1;
            else high = mid;
        }
        if (is_start) {
            long long best = 0;
            for (int at = low; at > 0; at &= at - 1)
                if (tree[at] > best) best = tree[at];
            total[i] = best + rides[5 * i + 4];
        } else {
            for (int at = low + 1; at <= n; at += at & -at)
                if (total[i] > tree[at]) tree[at] = total[i];
            if (total[i] > answer) answer = total[i];
        }
    }
    free(marks);
    free(keys);
    free(tree);
    free(total);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* rides = (int*)malloc(5 * n * sizeof(int));
    for (int i = 0; i < 5 * n; i++) scanf("%d", &rides[i]);
    printf("%lld\n", best_earnings(n, rides));
    free(rides);
    return 0;
}
