#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int marks(char right, char mark) {
    if (mark == '.') return 0;
    return right == mark ? 3 : -1;
}

/* key[i] is the right option, sheet[i] is row i. Return the best total. */
int best_score(int n, const char* key, const char* sheet) {
    int above = 0;
    for (int i = 0; i < n; i++) above += marks(key[i], sheet[i]);
    int best = above, below = 0;
    for (int p = n - 1; p >= 0; p--) {
        above -= marks(key[p], sheet[p]);
        if (p + 1 < n) below += marks(key[p], sheet[p + 1]);
        if (above + below > best) best = above + below;
    }
    return best;
}

static char key_text[100005], sheet_text[100005];

int main(void) {
    int n;
    if (scanf("%d %100000s %100000s", &n, key_text, sheet_text) != 3) return 0;
    printf("%d\n", best_score(n, key_text, sheet_text));
    return 0;
}
