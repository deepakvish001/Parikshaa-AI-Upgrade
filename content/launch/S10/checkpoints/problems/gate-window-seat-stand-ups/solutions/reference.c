#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long stand_ups(int p, const int* rows, const char* seats) {
    static const int between[6] = {6, 4, 0, 0, 8, 24};
    static int taken[100001];
    long long total = 0;
    for (int i = 0; i < p; i++) {
        int seat = seats[i] - 'A';
        total += __builtin_popcount(taken[rows[i]] & between[seat]);
        taken[rows[i]] |= 1 << seat;
    }
    return total;
}

int main(void) {
    int p;
    if (scanf("%d", &p) != 1) return 0;
    int* rows = (int*)malloc(p * sizeof(int));
    char* seats = (char*)malloc(p);
    for (int i = 0; i < p; i++) scanf("%d %c", &rows[i], &seats[i]);
    printf("%lld\n", stand_ups(p, rows, seats));
    free(rows);
    free(seats);
    return 0;
}
