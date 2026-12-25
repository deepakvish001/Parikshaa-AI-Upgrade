#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* There are k types; type i has sizes[i] sections, and counts holds all dish counts one type after another. */
long long count_plates(int k, const int* sizes, const int* counts) {
    const long long mod = 1000000007LL;
    long long total = 0;
    int pos = 0;
    for (int i = 0; i < k; i++) {
        long long plates = 1;
        for (int j = 0; j < sizes[i]; j++) plates = plates * counts[pos++] % mod;
        total = (total + plates) % mod;
    }
    return total;
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    int* sizes = (int*)malloc(k * sizeof(int));
    int* counts = (int*)malloc(100005 * sizeof(int));
    int pos = 0;
    for (int i = 0; i < k; i++) {
        scanf("%d", &sizes[i]);
        for (int j = 0; j < sizes[i]; j++) scanf("%d", &counts[pos++]);
    }
    printf("%lld\n", count_plates(k, sizes, counts));
    free(sizes);
    free(counts);
    return 0;
}
