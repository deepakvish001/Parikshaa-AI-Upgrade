#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char flipped(char c) {
    if (c == 'b') return 'd';
    if (c == 'd') return 'b';
    if (c == 'p') return 'q';
    if (c == 'q') return 'p';
    if (c == 'i' || c == 'l' || c == 'o' || c == 'v' || c == 'w' || c == 'x') return c;
    return '#';
}

long long count_mirror(const char* s) {
    int n = (int)strlen(s);
    char* flip = (char*)malloc(n + 1);
    for (int i = 0; i < n; i++) flip[i] = flipped(s[i]);
    int* radius = (int*)malloc(sizeof(int) * n);
    long long total = 0;
    for (int even = 0; even < 2; even++) {
        for (int i = 0; i < n; i++) radius[i] = 0;
        int left = 0, right = -1;
        for (int i = 0; i < n; i++) {
            if (!even && flip[i] != s[i]) continue;
            int k = 1 - even;
            if (i <= right) {
                int known = radius[left + right - i + even];
                if (known > right - i + 1) known = right - i + 1;
                if (known > k) k = known;
            }
            while (i + k < n && i - k - even >= 0 && flip[i + k] == s[i - k - even]) k++;
            radius[i] = k;
            total += k;
            if (i + k - 1 > right) {
                left = i - k + 1 - even;
                right = i + k - 1;
            }
        }
    }
    free(flip);
    free(radius);
    return total;
}

int main(void) {
    static char s[300005];
    if (scanf("%300000s", s) != 1) return 0;
    printf("%lld\n", count_mirror(s));
    return 0;
}
