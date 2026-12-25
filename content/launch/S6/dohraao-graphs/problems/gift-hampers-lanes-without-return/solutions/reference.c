#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i] and length[i] describe the lane above junction i, for i = 2..n */
long long shortest_ride(int n, const int* parent, const int* length, int k, const int* drops) {
    char* need = (char*)calloc(n + 1, 1);
    long long* depth = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + length[i];
    long long far = 0, lanes = 0;
    for (int j = 0; j < k; j++) {
        need[drops[j]] = 1;
        if (depth[drops[j]] > far) far = depth[drops[j]];
    }
    for (int i = n; i >= 2; i--) {
        if (need[i]) {
            need[parent[i]] = 1;
            lanes += length[i];
        }
    }
    free(need);
    free(depth);
    return 2 * lanes - far;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* length = (int*)calloc(n + 1, sizeof(int));
    int* drops = (int*)malloc(k * sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d %d", &parent[i], &length[i]);
    for (int i = 0; i < k; i++) scanf("%d", &drops[i]);
    printf("%lld\n", shortest_ride(n, parent, length, k, drops));
    free(parent);
    free(length);
    free(drops);
    return 0;
}
