#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int longest_growth(int n, int d, const int* h) {
    static int len[2005];
    int best = 1;
    for (int i = 0; i < n; i++) {
        len[i] = 1;
        for (int j = 0; j < i; j++) {
            int rise = h[i] - h[j];
            if (rise > 0 && rise <= d && len[j] + 1 > len[i]) len[i] = len[j] + 1;
        }
        if (len[i] > best) best = len[i];
    }
    return best;
}

int main(void) {
    int n, d;
    static int h[2005];
    if (scanf("%d %d", &n, &d) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\n", longest_growth(n, d, h));
    return 0;
}
