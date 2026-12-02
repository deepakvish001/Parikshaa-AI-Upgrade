#include <stdio.h>

static int p[100001], ans[100001];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 1; i <= n; i++) {
            scanf("%d", &p[i]);
            ans[i] = 0; /* clear the marks for this test case */
        }
        for (int i = 1; i <= n; i++) {
            if (ans[i] == 0) {
                int length = 0, j = i;
                do {
                    j = p[j];
                    length++;
                } while (j != i);
                j = i;
                while (ans[j] == 0) {
                    ans[j] = length;
                    j = p[j];
                }
            }
        }
        for (int i = 1; i <= n; i++) printf("%d%c", ans[i], i == n ? '\n' : ' ');
    }
    return 0;
}
