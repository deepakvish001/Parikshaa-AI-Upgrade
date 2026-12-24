#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* reports[i] is {len, start, end, best} of block i. */
long long longest_stretch(int m, int (*reports)[4]) {
    long long run = 0, answer = 0;
    for (int i = 0; i < m; i++) {
        int size = reports[i][0], start = reports[i][1], end = reports[i][2], best = reports[i][3];
        if (run + start > answer) answer = run + start;
        if (best > answer) answer = best;
        run = start == size ? run + size : end;
    }
    return answer;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int (*reports)[4] = malloc(m * sizeof(*reports));
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < 4; j++) scanf("%d", &reports[i][j]);
    }
    printf("%lld\n", longest_stretch(m, reports));
    return 0;
}
