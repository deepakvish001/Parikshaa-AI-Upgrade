#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long NONE = -2000000000000000000LL;

static long long smaller(long long x, long long y) { return x < y ? x : y; }

/* up to most stones of weight w go out (down) or come in; the result replaces best */
static void move(long long* best, int size, int w, long long gain, long long most, int down) {
    long long* after = (long long*)malloc(size * sizeof(long long));
    long long* key = (long long*)malloc(size * sizeof(long long));
    int* wait = (int*)malloc(size * sizeof(int));
    for (int x = 0; x < size; x++) after[x] = NONE;
    for (int begin = 0; begin < w && begin < size; begin++) {
        int head = 0, tail = 0, x = down ? size - 1 - begin : begin;
        for (int turn = 0; x >= 0 && x < size; turn++, x += down ? -w : w) {
            if (best[x] != NONE) {
                key[turn] = best[x] - turn * gain;
                while (tail > head && key[wait[tail - 1]] <= key[turn]) tail--;
                wait[tail++] = turn;
            }
            if (head < tail && wait[head] < turn - most) head++;
            if (head < tail) after[x] = key[wait[head]] + turn * gain;
        }
    }
    memcpy(best, after, size * sizeof(long long));
    free(after);
    free(key);
    free(wait);
}

/* Returns the largest strength of stones that weigh exactly target, or -1. */
long long best_counterweight(int n, long long target, const int* weight, const int* strength, const long long* stock) {
    int order[100], widest = 0, edge = n;
    long long taken[100] = {0}, rest = target, total = 0;
    for (int i = 0; i < n; i++) {
        int t = i;
        while (t > 0 && strength[i] * weight[order[t - 1]] > strength[order[t - 1]] * weight[i]) order[t] = order[t - 1], t--;
        order[t] = i;
        if (weight[i] > widest) widest = weight[i];
    }
    for (int t = 0; t < n && edge == n; t++) {
        int i = order[t];
        taken[i] = smaller(stock[i], rest / weight[i]);
        rest -= taken[i] * weight[i];
        total += taken[i] * strength[i];
        if (taken[i] < stock[i]) edge = t;
    }
    if (edge == n) return rest == 0 ? total : -1;
    long long reach = 2 * widest - 1;
    int low = widest * widest, size = low + (int)rest + 1;
    long long* best = (long long*)malloc(size * sizeof(long long));
    for (int x = 0; x < size; x++) best[x] = NONE;
    best[low] = 0;
    for (int t = 0; t < n; t++) {
        int i = order[t];
        long long out = smaller(taken[i], reach), left = smaller(stock[i] - taken[i], reach);
        if (out > 0) move(best, size, weight[i], -strength[i], out, 1);
        if (t >= edge && left > 0) move(best, size, weight[i], strength[i], left, 0);
    }
    long long answer = best[size - 1] == NONE ? -1 : total + best[size - 1];
    free(best);
    return answer;
}

int main(void) {
    int n, weight[100], strength[100];
    long long target, stock[100];
    if (scanf("%d %lld", &n, &target) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %lld", &weight[i], &strength[i], &stock[i]);
    printf("%lld\n", best_counterweight(n, target, weight, strength, stock));
    return 0;
}
