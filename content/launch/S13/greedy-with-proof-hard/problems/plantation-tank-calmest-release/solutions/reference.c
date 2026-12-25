#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
} Point;

static long long straight(Point p, Point q) {
    long long days = q.x - p.x, small = (q.y - p.y) / days, extra = (q.y - p.y) % days;
    return (days - extra) * small * small + extra * (small + 1) * (small + 1);
}

/* a[i] is the water of day i + 1. Returns the smallest total damage. */
long long least_damage(int n, long long C, const int* a) {
    /* Hulls of the lower wall (0) and the upper wall (1); start is the place of the corner,
       the last bend that can no longer change, and end is the last point. */
    Point* walls[2];
    int start[2] = {0, 0}, end[2] = {0, 0};
    Point corner = {0, 0};
    long long damage = 0, total = 0;
    for (int side = 0; side < 2; side++) {
        walls[side] = (Point*)malloc((n + 1) * sizeof(Point));
        walls[side][0] = corner;
    }
    for (int day = 1; day <= n; day++) {
        total += a[day - 1];
        long long lowest = total > C ? total - C : 0;
        if (day == n) lowest = total;
        for (int side = 0; side < 2; side++) {
            long long y = side == 0 ? lowest : total, sign = side == 0 ? 1 : -1;
            int back = 1 - side;
            Point *mine = walls[side], *other = walls[back];
            while (end[side] > start[side]) {
                Point p = mine[end[side] - 1], q = mine[end[side]];
                if (sign * ((q.y - p.y) * (day - q.x) - (y - q.y) * (q.x - p.x)) > 0) break;
                end[side]--;
            }
            if (end[side] == start[side]) {
                while (end[back] > start[back]) {
                    Point t = other[start[back] + 1];
                    if (sign * ((y - corner.y) * (t.x - corner.x) - (t.y - corner.y) * (day - corner.x)) <= 0) break;
                    damage += straight(corner, t);
                    corner = t;
                    start[back]++;
                }
                mine[end[side]] = corner;
            }
            Point now = {day, y};
            mine[++end[side]] = now;
        }
    }
    Point last = {n, total};
    free(walls[0]);
    free(walls[1]);
    return damage + straight(corner, last);
}

int main(void) {
    int n;
    long long C;
    if (scanf("%d %lld", &n, &C) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", least_damage(n, C, a));
    free(a);
    return 0;
}
