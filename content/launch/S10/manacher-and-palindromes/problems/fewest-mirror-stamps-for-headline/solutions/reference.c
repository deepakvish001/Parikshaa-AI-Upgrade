#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_stamps(const char* s, int w) {
    int n = strlen(s), m = 2 * n + 1;
    char* t = (char*)malloc(m);
    int* d = (int*)malloc(m * sizeof(int));
    int* reach = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : s[i / 2];
    int left = 0, right = -1;
    for (int i = 0; i < m; i++) {
        int k = 0;
        if (i <= right) k = d[left + right - i] < right - i ? d[left + right - i] : right - i;
        while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
        d[i] = k;
        if (i + k > right) left = i - k, right = i + k;
        int width = k;
        if (width > w) width = w - (k - w) % 2;
        int start = (i - width) / 2;
        if (start + width > reach[start]) reach[start] = start + width;
    }
    int stamps = 0, done = 0, far = 0;
    for (int x = 0; x < n; x++) {
        if (reach[x] > far) far = reach[x];
        if (x == done) {
            done = far;
            stamps++;
        }
    }
    free(t);
    free(d);
    free(reach);
    return stamps;
}

int main(void) {
    static char s[100005];
    int w;
    if (scanf("%100004s %d", s, &w) != 2) return 0;
    printf("%d\n", fewest_stamps(s, w));
    return 0;
}
