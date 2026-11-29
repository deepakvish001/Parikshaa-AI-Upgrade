#include <stdio.h>

static int marks[100000];

/* marks points to the caller's boxes. Decide with the old mark, then change and count. */
int add_bonus(int *marks, int n) {
    int changed = 0;
    for (int i = 0; i < n; i++) {
        if (marks[i] < 40) {
            marks[i] += 5;
            changed++;
        }
    }
    return changed;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &marks[i]);
    int changed = add_bonus(marks, n);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", marks[i]);
    }
    printf("\n%d\n", changed);
    return 0;
}
