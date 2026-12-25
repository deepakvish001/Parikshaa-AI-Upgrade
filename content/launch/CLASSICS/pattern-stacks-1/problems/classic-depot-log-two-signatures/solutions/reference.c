#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the fewest marks to insert. */
int fewest_marks(const char* log) {
    int open = 0, added = 0;
    for (int i = 0; log[i]; i++) {
        if (log[i] == '(') {
            open++;
            continue;
        }
        if (log[i + 1] == ')') i++;
        else added++;
        if (open > 0) open--;
        else added++;
    }
    return added + 2 * open;
}

int main(void) {
    static char log[100005];
    if (scanf("%100004s", log) != 1) return 0;
    printf("%d\n", fewest_marks(log));
    return 0;
}
