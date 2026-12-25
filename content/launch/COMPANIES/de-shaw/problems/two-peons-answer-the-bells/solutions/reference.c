#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long fewest_steps(int n, int L, long long p, long long q, const long long *rooms) {
    long long *idle = malloc((n + 2) * sizeof(long long));
    long long *value = malloc((n + 2) * sizeof(long long));
    int *start = malloc((n + 2) * sizeof(int));
    idle[0] = q;
    idle[1] = p;
    value[0] = llabs(p - rooms[0]);
    value[1] = llabs(q - rooms[0]);
    start[0] = start[1] = 0;
    int head = 0, size = 2;
    long long shift = 0;
    for (int i = 1; i < n; i++) {
        long long room = rooms[i];
        long long sw = -1;
        for (int k = head; k < size; k++) {
            long long c = value[k] + llabs(idle[k] - room);
            if (k == head || c < sw) sw = c;
        }
        sw += shift;
        shift += llabs(room - rooms[i - 1]);
        idle[size] = rooms[i - 1];
        value[size] = sw - shift;
        start[size] = i;
        size++;
        while (i - start[head] + 1 > L) head++;
    }
    long long best = value[head];
    for (int k = head; k < size; k++) if (value[k] < best) best = value[k];
    free(idle);
    free(value);
    free(start);
    return best + shift;
}

int main(void) {
    int n, L;
    long long p, q;
    if (scanf("%d %d %lld %lld", &n, &L, &p, &q) != 4) return 0;
    long long *rooms = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) if (scanf("%lld", &rooms[i]) != 1) return 0;
    printf("%lld\n", fewest_steps(n, L, p, q, rooms));
    return 0;
}
