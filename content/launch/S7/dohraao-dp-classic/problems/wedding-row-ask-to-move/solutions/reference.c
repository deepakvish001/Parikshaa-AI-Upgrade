#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_to_move(int n, const int* a) {
    static int keep[2000];
    int top = 0;
    for (int i = 0; i < n; i++) {
        keep[i] = 1;
        for (int j = 0; j < i; j++)
            if (a[j] <= a[i] && keep[j] + 1 > keep[i]) keep[i] = keep[j] + 1;
        if (keep[i] > top) top = keep[i];
    }
    return n - top;
}

int main(void) {
    static int a[2000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", fewest_to_move(n, a));
    return 0;
}
