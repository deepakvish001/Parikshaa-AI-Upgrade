#include <stdio.h>

int rings = 0; /* global counter: every function in the file can see it */

/* A new day starts: set rings back to 0. */
void new_day(void) {
    /* TODO: your code here */
}

/* Called once for every vehicle. Add 1 to rings when speed is above limit. */
void ring(int speed, int limit) {
    /* TODO: your code here */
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
