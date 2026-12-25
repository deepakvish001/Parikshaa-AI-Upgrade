#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int room;
    int step;
} End;

static int by_room(const void* a, const void* b) {
    int x = ((const End*)a)->room, y = ((const End*)b)->room;
    return (x > y) - (x < y);
}

/* One chair went from from_room[i] to to_room[i]. Returns the fewest minutes to restore every room. */
long long carry_minutes(int n, const int* from_room, const int* to_room) {
    End* ends = (End*)calloc(2 * (size_t)n, sizeof(End));
    for (int i = 0; i < n; i++) {
        ends[2 * i] = (End){from_room[i], -1};
        ends[2 * i + 1] = (End){to_room[i], 1};
    }
    qsort(ends, 2 * (size_t)n, sizeof(End), by_room);
    long long total = 0, same = 0, extra = 0, missing = 0;
    int change = 0;
    for (int i = 0; i < 2 * n; i++) {
        change += ends[i].step;
        if (i + 1 < 2 * n && ends[i + 1].room == ends[i].room) continue;
        if (change > 0) {
            extra += change;
            total += change;
        } else {
            missing -= change;
        }
        change = 0;
        if (i + 1 == 2 * n || ends[i + 1].room / 100 != ends[i].room / 100) {
            same += extra < missing ? extra : missing;
            extra = missing = 0;
        }
    }
    free(ends);
    return 3 * total - 2 * same;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* from_room = (int*)calloc(n, sizeof(int));
    int* to_room = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &from_room[i], &to_room[i]);
    printf("%lld\n", carry_minutes(n, from_room, to_room));
    free(from_room);
    free(to_room);
    return 0;
}
