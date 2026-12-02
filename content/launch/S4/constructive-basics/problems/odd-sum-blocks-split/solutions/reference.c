#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        int *odd = malloc(sizeof(int) * (size_t)n);
        int cnt = 0;
        for (int i = 0; i < n; i++) {
            long long x;
            scanf("%lld", &x);
            if (x % 2 != 0) odd[cnt++] = i + 1;   /* -3 % 2 is -1 in C: test "not 0" */
        }
        if (cnt >= k && (cnt - k) % 2 == 0) {
            printf("YES\n");
            for (int j = 0; j < k - 1; j++) printf("%d ", odd[j]);
            printf("%d\n", n);
        } else {
            printf("NO\n");
        }
        free(odd);
    }
    return 0;
}
