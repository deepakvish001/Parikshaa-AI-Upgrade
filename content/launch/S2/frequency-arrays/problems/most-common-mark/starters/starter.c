#include <stdio.h>

static int marks[100000];

struct MarkCount {
    int mark;
    int count;
};

/* Return the mark that appears most often, and how many times.
   On a tie, return the smallest such mark. */
struct MarkCount most_common_mark(const int *marks, int n) {
    struct MarkCount r = {0, 0};
    /* TODO: your code here */
    return r;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &marks[i]);
    struct MarkCount r = most_common_mark(marks, n);
    printf("%d %d\n", r.mark, r.count);
    return 0;
}
