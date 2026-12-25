#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long mirror_pieces(const char* s) {
    char flip[128] = {0};
    const char *from = "ilovwxbdpq#", *to = "ilovwxdbqp#";
    for (int j = 0; from[j]; j++) flip[(int)from[j]] = to[j];
    int n = strlen(s), m = 2 * n + 1;
    char* t = (char*)malloc(m);
    int* d = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : s[i / 2];
    int left = 0, right = -1;
    long long total = 0;
    for (int i = 0; i < m; i++) {
        d[i] = -1;
        if (flip[(int)t[i]] == t[i]) {
            int k = 0;
            if (i <= right) k = d[left + right - i] < right - i ? d[left + right - i] : right - i;
            while (i - k - 1 >= 0 && i + k + 1 < m && flip[(int)t[i - k - 1]] == t[i + k + 1]) k++;
            d[i] = k;
            if (i + k > right) left = i - k, right = i + k;
        }
        total += (d[i] + 1) / 2;
    }
    free(t);
    free(d);
    return total;
}

int main(void) {
    static char s[100005];
    if (scanf("%100004s", s) != 1) return 0;
    printf("%lld\n", mirror_pieces(s));
    return 0;
}
