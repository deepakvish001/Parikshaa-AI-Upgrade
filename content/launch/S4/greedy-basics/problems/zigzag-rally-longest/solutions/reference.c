#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int prev, cur;
    scanf("%d", &prev);
    int count = 1;   /* the first checkpoint is always chosen */
    int last = 0;    /* direction of the last chosen step: 1 up, -1 down, 0 none yet */
    for (int i = 1; i < n; i++) {
        scanf("%d", &cur);
        if (cur != prev) {
            int s = cur > prev ? 1 : -1;
            if (s != last) {
                count++;
                last = s;
            }
        }
        prev = cur;
    }
    printf("%d\n", count);
    return 0;
}
