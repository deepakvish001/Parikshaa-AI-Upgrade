#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* log is the register, one 'I' or 'O' for each line. */
int missing_lines(const char* log) {
    int added = 0;
    int inside = 1;
    for (int i = 0; log[i] != '\0'; i++) {
        if ((log[i] == 'I') == inside) added++;
        inside = log[i] == 'I';
    }
    if (!inside) added++;
    return added;
}

int main(void) {
    static char log[100005];
    if (scanf("%100000s", log) != 1) return 0;
    printf("%d\n", missing_lines(log));
    return 0;
}
