#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int can_cross(const long long* stones, int n) {
    char* can = (char*)calloc((size_t)n * (n + 2), 1);
    can[0] = 1;
    int any = 0;
    for (int i = 1; i < n; i++) {
        any = 0;
        for (int j = 0; j < i; j++) {
            long long gap = stones[i] - stones[j];
            if (gap > j + 1) continue;
            char* back = can + (size_t)j * (n + 2);
            int d = (int)gap;
            if (back[d] || back[d - 1] || back[d + 1]) {
                can[(size_t)i * (n + 2) + d] = 1;
                any = 1;
            }
        }
    }
    free(can);
    return any;
}

int main(void) {
    static long long stones[2005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &stones[i]);
    puts(can_cross(stones, n) ? "YES" : "NO");
    return 0;
}
