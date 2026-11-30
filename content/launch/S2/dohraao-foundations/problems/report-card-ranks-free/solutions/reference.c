#include <stdio.h>
#include <stdlib.h>

#define MAX_MARK 100

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *marks = malloc(sizeof(int) * (size_t)n);
    /* cnt[v]: how many students got exactly v marks. */
    int cnt[MAX_MARK + 2] = {0};
    for (int k = 0; k < n; k++) {
        scanf("%d", &marks[k]);
        cnt[marks[k]] += 1;
    }
    /* more[v]: how many students got more than v marks (a suffix sum of cnt). */
    int more[MAX_MARK + 2] = {0};
    for (int v = MAX_MARK - 1; v >= 0; v--) more[v] = more[v + 1] + cnt[v + 1];
    for (int k = 0; k < n; k++) {
        if (k > 0) putchar(' ');
        printf("%d", 1 + more[marks[k]]);
    }
    putchar('\n');
    free(marks);
    return 0;
}
