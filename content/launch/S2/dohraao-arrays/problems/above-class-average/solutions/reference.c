#include <stdio.h>

static char names[20000][11];
static long long marks[20000];
static int above[20000];

/* marks > total / n is the same as marks * n > total, with no fraction. The sum needs 64 bits.
   Fills above[] with the indexes of the students above the average and returns how many there are. */
int above_average(const long long *marks, int n, int *above) {
    long long total = 0;
    for (int i = 0; i < n; i++) total += marks[i];
    int k = 0;
    for (int i = 0; i < n; i++) {
        if (marks[i] * n > total) above[k++] = i;
    }
    return k;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%10s %lld", names[i], &marks[i]);
    int k = above_average(marks, n, above);
    if (k == 0) {
        printf("NONE\n");
        return 0;
    }
    for (int j = 0; j < k; j++) {
        if (j > 0) putchar(' ');
        fputs(names[above[j]], stdout);
    }
    putchar('\n');
    return 0;
}
