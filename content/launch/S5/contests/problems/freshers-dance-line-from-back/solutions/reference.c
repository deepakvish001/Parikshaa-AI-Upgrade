#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ahead[i] is the student in front of student i (ahead[0] is not used). Return the number, or -1. */
int from_back(int n, const int* ahead, int x, int k) {
    int* behind = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++)
        if (ahead[i]) behind[ahead[i]] = i;
    int at = x;
    while (behind[at]) at = behind[at];
    for (int steps = k - 1; steps && at; steps--) at = ahead[at];
    free(behind);
    return at ? at : -1;
}

int main(void) {
    int n, x, k;
    if (scanf("%d %d %d", &n, &x, &k) != 3) return 0;
    int* ahead = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &ahead[i]);
    printf("%d\n", from_back(n, ahead, x, k));
    free(ahead);
    return 0;
}
