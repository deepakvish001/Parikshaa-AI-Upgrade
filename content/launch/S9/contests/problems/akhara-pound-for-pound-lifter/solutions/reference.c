#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int strongest(int n, const long long* lift, const long long* weight) {
    int best = 0;
    for (int i = 1; i < n; i++) {
        long long mine = lift[i] * weight[best];
        long long theirs = lift[best] * weight[i];
        if (mine > theirs || (mine == theirs && weight[i] < weight[best])) best = i;
    }
    return best + 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* lift = (long long*)malloc(n * sizeof(long long));
    long long* weight = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &lift[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &weight[i]);
    printf("%d\n", strongest(n, lift, weight));
    free(lift);
    free(weight);
    return 0;
}
