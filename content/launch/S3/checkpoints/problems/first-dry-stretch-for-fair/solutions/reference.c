#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fair_start(int n, int k, const char* s) {
    int run = 0;
    for (int i = 0; i < n; i++) {
        run = s[i] == 'R' ? 0 : run + 1;
        if (run == k) return i - k + 2;
    }
    return -1;
}

int main(void) {
    static char s[100005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        if (scanf("%d %d %100000s", &n, &k, s) != 3) return 0;
        printf("%d\n", fair_start(n, k, s));
    }
    return 0;
}
