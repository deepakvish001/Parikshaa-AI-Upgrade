#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int first_take(int n, const int* sizes, int m) {
    int* one = (int*)calloc(n + 1, sizeof(int));
    int* two = (int*)calloc(n + 1, sizeof(int));
    for (int r = 1; r <= n; r++) {
        for (int i = 0; i < m && sizes[i] <= r; i++) {
            int x = sizes[i];
            int a = one[r - x], b = two[r - x];
            if (a == 0 || (b == 0 && a == x)) {
                if (one[r] == 0) one[r] = x;
                else { two[r] = x; break; }
            }
        }
    }
    int answer = one[n];
    free(one);
    free(two);
    return answer;
}

int main(void) {
    int n, m, sizes[10];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &sizes[i]);
    printf("%d\n", first_take(n, sizes, m));
    return 0;
}
