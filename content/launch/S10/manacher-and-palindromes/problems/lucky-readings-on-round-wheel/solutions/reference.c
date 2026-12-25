#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long wheel_readings(const char* s) {
    int n = strlen(s), m = 4 * n + 1;
    char* t = (char*)malloc(m);
    int* d = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : s[(i / 2) % n];
    int left = 0, right = -1;
    for (int i = 0; i < m; i++) {
        int k = 0;
        if (i <= right) k = d[left + right - i] < right - i ? d[left + right - i] : right - i;
        while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
        d[i] = k;
        if (i + k > right) left = i - k, right = i + k;
    }
    long long total = 0;
    for (int i = n; i < 3 * n; i++) {
        int length = d[i];
        if (length > n) length = n - (d[i] - n) % 2;
        total += (length + 1) / 2;
    }
    free(t);
    free(d);
    return total;
}

int main(void) {
    static char s[100005];
    if (scanf("%100004s", s) != 1) return 0;
    printf("%lld\n", wheel_readings(s));
    return 0;
}
