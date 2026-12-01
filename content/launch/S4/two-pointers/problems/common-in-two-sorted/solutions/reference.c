#include <stdio.h>

static int a[100000], b[100000], common[100000];

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < m; j++) scanf("%d", &b[j]);
    /* i walks sheet A, j walks sheet B. The smaller of a[i] and b[j] cannot appear on the
       other sheet any more, so that pointer moves on. */
    int i = 0, j = 0, k = 0;
    while (i < n && j < m) {
        if (a[i] < b[j]) {
            i++;
        } else if (a[i] > b[j]) {
            j++;
        } else {
            common[k++] = a[i];
            i++;
            j++;
        }
    }
    printf("%d", k);
    for (int t = 0; t < k; t++) printf(" %d", common[t]);
    printf("\n");
    return 0;
}
