#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest time. */
double spread_time(const int* pos, const int* speed, int n, int gap) {
    int slow = 1000;
    for (int i = 0; i < n; i++)
        if (speed[i] < slow) slow = speed[i];
    double low = 0, high = ((double)n * gap + pos[n - 1] - pos[0]) / slow + 1;
    for (int it = 0; it < 70; it++) {
        double mid = (low + high) / 2, last = -1e18;
        int ok = 1;
        for (int i = 0; i < n && ok; i++) {
            double move = speed[i] * mid;
            last += gap;
            if (last < pos[i] - move) last = pos[i] - move;
            if (last > pos[i] + move) ok = 0;
        }
        if (ok) high = mid;
        else low = mid;
    }
    return low > 0 ? high : 0;
}

int main(void) {
    int n, gap;
    if (scanf("%d %d", &n, &gap) != 2) return 0;
    int* pos = (int*)malloc(n * sizeof(int));
    int* speed = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &pos[i]);
    for (int i = 0; i < n; i++) scanf("%d", &speed[i]);
    printf("%.9f\n", spread_time(pos, speed, n, gap));
    free(pos);
    free(speed);
    return 0;
}
