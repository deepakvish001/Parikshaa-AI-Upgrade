#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int most_stars(int n, int B, const int* price, const int* stars) {
    static long long low[10005];
    int top = 0;
    for (int i = 0; i < n; i++) top += stars[i];
    for (int t = 1; t <= top; t++) low[t] = 1000000000000000000LL;
    low[0] = 0;
    for (int i = 0; i < n; i++)
        for (int total = top; total >= stars[i]; total--)
            if (low[total - stars[i]] + price[i] < low[total]) low[total] = low[total - stars[i]] + price[i];
    int best = 0;
    for (int t = 0; t <= top; t++)
        if (low[t] <= B) best = t;
    return best;
}

int main(void) {
    int n, B, price[100], stars[100];
    if (scanf("%d %d", &n, &B) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &price[i], &stars[i]);
    printf("%d\n", most_stars(n, B, price, stars));
    return 0;
}
