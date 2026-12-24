#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long least_climb(int r, int c, const int* h) {
    long long* cost = (long long*)calloc(c, sizeof(long long));
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            if (i == 0 && j == 0) continue;
            int here = h[i * c + j];
            long long above = 1LL << 62, left = 1LL << 62;
            if (i) above = cost[j] + (here > h[(i - 1) * c + j] ? here - h[(i - 1) * c + j] : 0);
            if (j) left = cost[j - 1] + (here > h[i * c + j - 1] ? here - h[i * c + j - 1] : 0);
            cost[j] = above < left ? above : left;
        }
    }
    long long answer = cost[c - 1];
    free(cost);
    return answer;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    int* h = (int*)malloc(r * c * sizeof(int));
    for (int i = 0; i < r * c; i++) scanf("%d", &h[i]);
    printf("%lld\n", least_climb(r, c, h));
    return 0;
}
