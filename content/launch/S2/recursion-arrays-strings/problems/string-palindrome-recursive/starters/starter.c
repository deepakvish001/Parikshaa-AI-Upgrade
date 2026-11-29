#include <stdio.h>
#include <string.h>

static char w[5001];

/* Return 1 if s[i .. j] reads the same both ways, else 0, using recursion (no loop).
   Base case: i >= j. Recursive case: if s[i] != s[j] the answer is 0, else check is_pal(s, i + 1, j - 1). */
int is_pal(const char *s, int i, int j) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%5000s", w);
        int n = (int)strlen(w);
        puts(is_pal(w, 0, n - 1) ? "YES" : "NO");
    }
    return 0;
}
