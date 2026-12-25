#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* value;
static long long *count_of, *total, *best, *fresh;
static int left_end = 1, right_end = 0;
static long long noise = 0;

static void drop_front(void) {
    int v = value[left_end - 1];
    count_of[v]--;
    total[v] -= left_end;
    noise -= total[v] - count_of[v] * left_end;
    left_end++;
}

static void solve(int low, int high, int from_cut, int to_cut) {
    if (low > high) return;
    int end = (low + high) / 2, top = end - 1 < to_cut ? end - 1 : to_cut, start = from_cut + 1;
    while (left_end > start) {
        left_end--;
        int v = value[left_end - 1];
        noise += total[v] - count_of[v] * left_end;
        count_of[v]++;
        total[v] += left_end;
    }
    while (right_end < end) {
        right_end++;
        int v = value[right_end - 1];
        noise += count_of[v] * right_end - total[v];
        count_of[v]++;
        total[v] += right_end;
    }
    while (left_end < start) drop_front();
    while (right_end > end) {
        int v = value[right_end - 1];
        count_of[v]--;
        total[v] -= right_end;
        noise -= count_of[v] * right_end - total[v];
        right_end--;
    }
    long long found = -1;
    int where = from_cut;
    for (int cut = from_cut;; cut++) {
        if (found < 0 || best[cut] + noise < found) {
            found = best[cut] + noise;
            where = cut;
        }
        if (cut == top) break;
        drop_front();
    }
    fresh[end] = found;
    solve(low, end - 1, from_cut, where);
    solve(end + 1, high, where, to_cut);
}

long long least_noise(int n, int k, const int* patrol) {
    value = patrol;
    count_of = (long long*)calloc(n + 1, sizeof(long long));
    total = (long long*)calloc(n + 1, sizeof(long long));
    best = (long long*)malloc((n + 1) * sizeof(long long));
    fresh = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) best[i] = 1LL << 60;
    best[0] = 0;
    for (int layer = 1; layer <= k; layer++) {
        for (int i = 0; i <= n; i++) fresh[i] = 1LL << 60;
        solve(layer, n, layer - 1, n - 1);
        long long* swap = best;
        best = fresh;
        fresh = swap;
    }
    long long answer = best[n];
    free(count_of);
    free(total);
    free(best);
    free(fresh);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* patrol = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &patrol[i]);
    printf("%lld\n", least_noise(n, k, patrol));
    free(patrol);
    return 0;
}
