#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i], km[i], mud[i] describe the road of village i = 2..n. */
long long longest_route(int n, const int* parent, const int* km, const int* mud) {
    long long* any_first = (long long*)calloc(n + 1, sizeof(long long));
    long long* tar_first = (long long*)calloc(n + 1, sizeof(long long));
    long long best = 0;
    for (int i = n; i >= 2; i--) {
        int p = parent[i];
        long long branch = km[i] + (mud[i] ? tar_first[i] : any_first[i]);
        long long partner = mud[i] ? tar_first[p] : any_first[p];
        if (branch + partner > best) best = branch + partner;
        if (branch > any_first[p]) any_first[p] = branch;
        if (!mud[i] && branch > tar_first[p]) tar_first[p] = branch;
    }
    free(any_first);
    free(tar_first);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* km = (int*)calloc(n + 1, sizeof(int));
    int* mud = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d %d %d", &parent[i], &km[i], &mud[i]);
    printf("%lld\n", longest_route(n, parent, km, mud));
    free(parent);
    free(km);
    free(mud);
    return 0;
}
