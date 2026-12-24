#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int l, r;
} Booking;

static int byStart(const void* a, const void* b) {
    int x = ((const Booking*)a)->l, y = ((const Booking*)b)->l;
    return (x > y) - (x < y);
}

/* Writes the total free and the longest free minutes. */
void free_time(int n, int start, int end, Booking* bookings, int* total, int* longest) {
    qsort(bookings, n, sizeof(Booking), byStart);
    int sum = 0, best = 0, busyUntil = start;
    for (int i = 0; i < n; i++) {
        int l = bookings[i].l > start ? bookings[i].l : start;
        int r = bookings[i].r < end ? bookings[i].r : end;
        if (l >= r) continue;
        if (l > busyUntil) {
            sum += l - busyUntil;
            if (l - busyUntil > best) best = l - busyUntil;
        }
        if (r > busyUntil) busyUntil = r;
    }
    sum += end - busyUntil;
    if (end - busyUntil > best) best = end - busyUntil;
    *total = sum;
    *longest = best;
}

int main(void) {
    int n, start, end;
    if (scanf("%d %d %d", &n, &start, &end) != 3) return 0;
    Booking* bookings = malloc(n * sizeof(Booking));
    for (int i = 0; i < n; i++)
        if (scanf("%d %d", &bookings[i].l, &bookings[i].r) != 2) return 0;
    int total, longest;
    free_time(n, start, end, bookings, &total, &longest);
    printf("%d %d\n", total, longest);
    free(bookings);
    return 0;
}
