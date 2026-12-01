#include <stdio.h>
#include <string.h>

#define MAXN 200005

static char s[MAXN];
static int st[MAXN + 1];

static char open_of(char c) {
    if (c == ')') return '(';
    if (c == ']') return '[';
    return '{';
}

/* Writes the length and the start (from 1, leftmost on ties, 0 if none) of the longest balanced stretch. */
static void longest_balanced(int *best_out, int *start_out) {
    int n = (int)strlen(s);
    int top = 0, best = 0, start = 0;
    st[top++] = -1; /* the wall */
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') {
            st[top++] = i;
        } else if (top > 1 && s[st[top - 1]] == open_of(c)) {
            top--;
            int length = i - st[top - 1];
            if (length > best) {
                best = length;
                start = st[top - 1] + 2;
            }
        } else {
            top = 0;
            st[top++] = i; /* a bad closer is the new wall */
        }
    }
    *best_out = best;
    *start_out = start;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int best, start;
        scanf("%200004s", s);
        longest_balanced(&best, &start);
        printf("%d %d\n", best, start);
    }
    return 0;
}
