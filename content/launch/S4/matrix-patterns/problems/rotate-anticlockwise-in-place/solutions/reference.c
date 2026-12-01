#include <stdio.h>

static int a[500][500];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    /* Step 1: transpose in place. Swap each pair above the diagonal (j > i) once. */
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            int t = a[i][j];
            a[i][j] = a[j][i];
            a[j][i] = t;
        }
    /* Step 2: reverse every column: swap a[top][j] with a[bot][j] for every j. */
    for (int top = 0, bot = n - 1; top < bot; top++, bot--)
        for (int j = 0; j < n; j++) {
            int t = a[top][j];
            a[top][j] = a[bot][j];
            a[bot][j] = t;
        }
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) printf("%d%c", a[i][j], j == n - 1 ? '\n' : ' ');
    return 0;
}
