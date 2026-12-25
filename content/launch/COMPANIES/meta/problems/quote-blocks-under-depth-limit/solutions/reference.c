#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_deletes(const char* s, int k) {
    int open_blocks = 0, removed = 0;
    for (int i = 0; s[i]; i++) {
        if (s[i] == '(') {
            if (open_blocks < k) open_blocks++;
            else removed++;
        } else if (s[i] == ')') {
            if (open_blocks > 0) open_blocks--;
            else removed++;
        }
    }
    return removed + open_blocks;
}

static char text[200005];

int main(void) {
    int n, k;
    if (scanf("%d %d %200000s", &n, &k, text) != 3) return 0;
    printf("%d\n", fewest_deletes(text, k));
    return 0;
}
