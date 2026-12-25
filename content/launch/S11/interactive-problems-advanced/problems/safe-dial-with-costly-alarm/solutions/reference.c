#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long code_x = 0;
static int cost_true = 0, cost_false = 0, spent = 0, limit_q = 0;

int ask(long long y) {
    int answer = code_x <= y;
    spent += answer ? cost_true : cost_false;
    if (spent > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    return answer;
}

long long find_code(long long n, int a, int b, int budget) {
    static long long room[1000];
    for (int c = 0; c <= budget; c++) {
        if (c < a || c < b) {
            room[c] = 1;
            continue;
        }
        long long sum = room[c - a] + room[c - b];
        room[c] = sum < n ? sum : n;
    }
    long long lo = 1, hi = n;
    int left = budget;
    while (lo < hi) {
        long long take = room[left - a];
        long long mid = lo + take - 1;
        if (mid > hi - 1) mid = hi - 1;
        if (ask(mid)) {
            hi = mid;
            left -= a;
        } else {
            lo = mid + 1;
            left -= b;
        }
    }
    return lo;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        if (scanf("%lld %d %d %d %lld", &n, &cost_true, &cost_false, &limit_q, &code_x) != 5) return 0;
        spent = 0;
        printf("%lld\n", find_code(n, cost_true, cost_false, limit_q));
    }
    return 0;
}
