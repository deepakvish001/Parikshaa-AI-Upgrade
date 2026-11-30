#include <stdio.h>

static long long v[100000], pos[100000], neg[100000];

/* Copy each value of v to pos (> 0) or neg (< 0); a 0 goes in neither. The counts come back through pc and nc. */
void split_by_sign(const long long *v, int n, long long *pos, int *pc, long long *neg, int *nc) {
    *pc = 0;
    *nc = 0;
    for (int i = 0; i < n; i++) {
        long long x = v[i];
        if (x > 0) pos[(*pc)++] = x;
        else if (x < 0) neg[(*nc)++] = x;
    }
}

/* Print one output line: the k values of w with single spaces, or EMPTY. */
void print_line(const long long *w, int k) {
    if (k == 0) {
        printf("EMPTY\n");
        return;
    }
    for (int i = 0; i < k; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", w[i]);
    }
    putchar('\n');
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    int pc, nc;
    split_by_sign(v, n, pos, &pc, neg, &nc);
    print_line(pos, pc);
    print_line(neg, nc);
    return 0;
}
