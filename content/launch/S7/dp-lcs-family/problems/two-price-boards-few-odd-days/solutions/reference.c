#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int almost_same(const char* a, const char* b, int k) {
    int n = strlen(a), m = strlen(b), best = 0;
    for (int shift = -(n - 1); shift < m; shift++) {
        int i = shift < 0 ? -shift : 0, j = shift > 0 ? shift : 0;
        int len = n - i < m - j ? n - i : m - j;
        int odd = 0, left = 0;
        for (int right = 0; right < len; right++) {
            if (a[i + right] != b[j + right]) odd++;
            while (odd > k) {
                if (a[i + left] != b[j + left]) odd--;
                left++;
            }
            if (right - left + 1 > best) best = right - left + 1;
        }
    }
    return best;
}

int main(void) {
    int k;
    static char a[1600], b[1600];
    if (scanf("%d %1599s %1599s", &k, a, b) != 3) return 0;
    printf("%d\n", almost_same(a, b, k));
    return 0;
}
