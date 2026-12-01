#include <stdio.h>

static int a[50000], b[50000], merged[100000];

/* a and b are increasing with no repeats. Put every roll number of either list into merged, increasing,
   each once. Returns how many went in. */
int merge_lists(const int *a, int n, const int *b, int m, int *merged) {
    int i = 0, j = 0, cnt = 0;
    while (i < n && j < m) {
        if (a[i] < b[j]) {
            merged[cnt++] = a[i++];
        } else if (a[i] > b[j]) {
            merged[cnt++] = b[j++];
        } else {
            merged[cnt++] = a[i];
            i++;
            j++;
        }
    }
    while (i < n) merged[cnt++] = a[i++];
    while (j < m) merged[cnt++] = b[j++];
    return cnt;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < m; j++) scanf("%d", &b[j]);
    int cnt = merge_lists(a, n, b, m, merged);
    for (int k = 0; k < cnt; k++) {
        if (k > 0) putchar(' ');
        printf("%d", merged[k]);
    }
    putchar('\n');
    return 0;
}
