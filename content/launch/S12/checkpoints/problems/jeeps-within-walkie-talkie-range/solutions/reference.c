#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A jeep starts at (x, y) and has count legs: t[i] seconds with velocity (vx[i], vy[i]). */
typedef struct {
    long long x, y;
    int count;
    long long t[30005], vx[30005], vy[30005];
} Jeep;

/* Return the total time during which the two jeeps are within reach of each other. */
double talk_time(long long reach, const Jeep* a, const Jeep* b) {
    long long px = b->x - a->x, py = b->y - a->y;
    int i = 0, j = 0;
    long long left_a = a->t[0], left_b = b->t[0];
    double total = 0;
    while (i < a->count || j < b->count) {
        long long first = i < a->count ? left_a : 1000000000LL;
        long long second = j < b->count ? left_b : 1000000000LL;
        long long step = first < second ? first : second;
        long long vx = (j < b->count ? b->vx[j] : 0) - (i < a->count ? a->vx[i] : 0);
        long long vy = (j < b->count ? b->vy[j] : 0) - (i < a->count ? a->vy[i] : 0);
        long long speed = vx * vx + vy * vy;
        if (speed == 0) {
            if (px * px + py * py <= reach * reach) total += step;
        } else {
            long long cross = px * vy - py * vx;
            long long room = speed * reach * reach - cross * cross;
            if (room > 0) {
                double middle = -(double)(px * vx + py * vy);
                double root = sqrt((double)room);
                double low = (middle - root) / speed;
                double high = (middle + root) / speed;
                if (low < 0) low = 0;
                if (high > step) high = step;
                if (high > low) total += high - low;
            }
        }
        px += vx * step;
        py += vy * step;
        if (i < a->count) {
            left_a -= step;
            if (left_a == 0) {
                i++;
                left_a = i < a->count ? a->t[i] : 0;
            }
        }
        if (j < b->count) {
            left_b -= step;
            if (left_b == 0) {
                j++;
                left_b = j < b->count ? b->t[j] : 0;
            }
        }
    }
    return total;
}

int main(void) {
    static Jeep jeeps[2];
    long long reach;
    if (scanf("%lld", &reach) != 1) return 0;
    for (int s = 0; s < 2; s++) {
        Jeep* jeep = &jeeps[s];
        scanf("%lld %lld %d", &jeep->x, &jeep->y, &jeep->count);
        for (int i = 0; i < jeep->count; i++) scanf("%lld %lld %lld", &jeep->t[i], &jeep->vx[i], &jeep->vy[i]);
    }
    printf("%.6f\n", talk_time(reach, &jeeps[0], &jeeps[1]));
    return 0;
}
