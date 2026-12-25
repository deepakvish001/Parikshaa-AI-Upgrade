#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of rooms with a packet and writes the final room. */
int trolley_run(int n, const char* commands, int* final_room) {
    char* packet = (char*)calloc(n + 1, 1);
    int room = 1, step = 1, total = 0;
    for (int i = 0; commands[i]; i++) {
        if (commands[i] == 'T') {
            step = -step;
        } else if (commands[i] == 'D') {
            packet[room] ^= 1;
            total += packet[room] ? 1 : -1;
        } else if (n > 1) {
            if (room + step < 1 || room + step > n) step = -step;
            room += step;
        }
    }
    free(packet);
    *final_room = room;
    return total;
}

static char commands[100005];

int main(void) {
    int n, room;
    if (scanf("%d %100001s", &n, commands) != 2) return 0;
    int total = trolley_run(n, commands, &room);
    printf("%d %d\n", total, room);
    return 0;
}
