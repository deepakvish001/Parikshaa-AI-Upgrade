#include <stdio.h>

static int marks[100000];

/* Give 5 extra marks to every mark below 40, in the caller's array. Return how many changed. */
int add_bonus(int *marks, int n) {
    /* TODO: your code here */
    return 0;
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
