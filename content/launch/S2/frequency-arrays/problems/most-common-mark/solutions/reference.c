#include <stdio.h>

static int marks[100000];

struct MarkCount {
    int mark;
    int count;
};

/* Count the marks 0..100, then keep the smallest mark with the biggest count. */
struct MarkCount most_common_mark(const int *marks, int n) {
    int cnt[101] = {0};
    for (int i = 0; i < n; i++) {
        int x = marks[i];
        cnt[x]++;
    }
    int best = 0;
    for (int v = 1; v <= 100; v++) {
        if (cnt[v] > cnt[best]) best = v;
    }
    struct MarkCount r = {best, cnt[best]};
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
