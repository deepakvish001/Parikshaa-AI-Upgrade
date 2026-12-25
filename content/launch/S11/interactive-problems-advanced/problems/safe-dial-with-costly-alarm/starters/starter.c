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
    /* TODO: your code here */
    return 1;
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
