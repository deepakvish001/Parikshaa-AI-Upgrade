#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the number of rooms into *rooms and the stickers left into *left. */
void label_rooms(long long first, long long s, long long* rooms, long long* left) {
    long long edge = 10, room = first, count = 0;
    int digits = 1;
    while (edge <= first) {
        edge *= 10;
        digits++;
    }
    while (1) {
        long long take = edge - room;
        if (s / digits < take) take = s / digits;
        count += take;
        s -= take * digits;
        if (room + take < edge) break;
        room = edge;
        edge *= 10;
        digits++;
    }
    *rooms = count;
    *left = s;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long first, s, rooms, left;
        if (scanf("%lld %lld", &first, &s) != 2) return 0;
        label_rooms(first, s, &rooms, &left);
        printf("%lld %lld\n", rooms, left);
    }
    return 0;
}
