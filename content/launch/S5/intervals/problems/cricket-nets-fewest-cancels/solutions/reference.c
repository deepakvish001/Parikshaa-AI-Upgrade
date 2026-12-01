#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int l, r;
} Booking;

static int by_end(const void* a, const void* b) {
    const Booking* x = (const Booking*)a;
    const Booking* y = (const Booking*)b;
    return (x->r > y->r) - (x->r < y->r);
}

/* A session uses the net during [l, r). Returns the fewest sessions to cancel so that none clash. */
int fewest_cancels(Booking* bookings, int n) {
    qsort(bookings, n, sizeof(Booking), by_end);
    int free_at = 0, cancelled = 0;
    for (int i = 0; i < n; i++) {
        if (bookings[i].l >= free_at) free_at = bookings[i].r; /* keep it */
        else cancelled++;                                      /* clashes: cancel it */
    }
    return cancelled;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    Booking* bookings = (Booking*)malloc(sizeof(Booking) * 50001);
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d %d", &bookings[i].l, &bookings[i].r);
        printf("%d\n", fewest_cancels(bookings, n));
    }
    free(bookings);
    return 0;
}
