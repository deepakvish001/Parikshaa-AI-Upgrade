#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the presses into p (1-based) and c. Return how many, or -1 when it cannot be done. */
int press_plan(int n, int k, const char* s, int* p, char* c) {
    int run = 0, start = -1, m = 0;
    for (int i = 0; i < n; i++) {
        run = (i > 0 && s[i] == s[i - 1]) ? run + 1 : 1;
        if (run >= k) {
            start = i - k + 1;
            break;
        }
    }
    if (start < 0) return -1;
    for (int i = 0; i < start; i++) {
        p[m] = i + 1;
        c[m++] = s[i];
    }
    for (int end = n - 1; end >= start + k; end--) {
        p[m] = end - k + 2;
        c[m++] = s[end];
    }
    p[m] = start + 1;
    c[m++] = s[start];
    return m;
}

int main(void) {
    static char s[100005], c[100005];
    static int p[100005];
    int n, k;
    if (scanf("%d %d %100000s", &n, &k, s) != 3) return 0;
    int m = press_plan(n, k, s, p, c);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) printf("%d %c\n", p[i], c[i]);
    return 0;
}
