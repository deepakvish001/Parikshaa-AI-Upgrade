#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* line has only 'N' and 'T'. Returns "Neem" or "Teak". */
const char* last_wing(const char* line) {
    int n = (int)strlen(line);
    int* neem = (int*)malloc(2 * n * sizeof(int));
    int* teak = (int*)malloc(2 * n * sizeof(int));
    int nh = 0, nt = 0, th = 0, tt = 0;
    for (int i = 0; i < n; i++) {
        if (line[i] == 'N') neem[nt++] = i;
        else teak[tt++] = i;
    }
    while (nh < nt && th < tt) {
        int a = neem[nh++], b = teak[th++];
        if (a < b) neem[nt++] = a + n;
        else teak[tt++] = b + n;
    }
    const char* answer = nh < nt ? "Neem" : "Teak";
    free(neem);
    free(teak);
    return answer;
}

int main(void) {
    static char line[100005];
    if (scanf("%100004s", line) != 1) return 0;
    printf("%s\n", last_wing(line));
    return 0;
}
