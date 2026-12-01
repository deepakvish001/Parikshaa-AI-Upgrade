#include <stdio.h>

int rings = 0; /* global: every function in the file can see it */

/* A new day starts: the counter goes back to 0. */
void new_day(void) {
    rings = 0;
}

/* Called once for every vehicle. */
void ring(int speed, int limit) {
    if (speed > limit) rings++;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, limit;
        scanf("%d %d", &n, &limit);
        new_day();
        for (int i = 0; i < n; i++) {
            int speed;
            scanf("%d", &speed);
            ring(speed, limit);
        }
        printf("%d\n", rings);
    }
    return 0;
}
