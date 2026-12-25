#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long almost_lucky(const char* s) {
    const unsigned long long P = 2147483647ULL, BASE = 131542ULL;
    int n = strlen(s), m = 2 * n + 1;
    unsigned long long* h = (unsigned long long*)malloc(m * sizeof(*h));
    unsigned long long* pw = (unsigned long long*)malloc(m * sizeof(*pw));
    h[0] = 0;
    pw[0] = 1;
    for (int j = 0; j < 2 * n; j++) {
        char c = j < n ? s[j] : s[2 * n - 1 - j];
        h[j + 1] = (h[j] * BASE + c) % P;
        pw[j + 1] = pw[j] * BASE % P;
    }
    char* t = (char*)malloc(m);
    int* d = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : s[i / 2];
    int left = 0, right = -1;
    long long total = 0;
    for (int i = 0; i < m; i++) {
        int k = 0;
        if (i <= right) k = d[left + right - i] < right - i ? d[left + right - i] : right - i;
        while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
        d[i] = k;
        if (i + k > right) left = i - k, right = i + k;
        int a = (i - k) / 2, b = a + k;
        total += (k + 1) / 2;
        if (a > 0 && b < n) {
            int more = 0, high = a - 1 < n - b - 1 ? a - 1 : n - b - 1;
            int x = b + 1, y = 2 * n - a + 1;
            while (more < high) {
                int mid = (more + high + 1) / 2;
                unsigned long long one = (h[x + mid] + P * P - h[x] * pw[mid]) % P;
                unsigned long long two = (h[y + mid] + P * P - h[y] * pw[mid]) % P;
                if (one == two) more = mid;
                else high = mid - 1;
            }
            total += 1 + more;
        }
    }
    free(h);
    free(pw);
    free(t);
    free(d);
    return total;
}

int main(void) {
    static char s[100005];
    if (scanf("%100004s", s) != 1) return 0;
    printf("%lld\n", almost_lucky(s));
    return 0;
}
