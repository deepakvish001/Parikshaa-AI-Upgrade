#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int S_, W_, K_, taken = 0, stop_at[105], rides_of[105];
static long long free_at[105], money_of[105];

void stand_init(int s, int k, int w, const int* stops) {
    S_ = s;
    K_ = k;
    W_ = w;
    for (int i = 0; i < k; i++) stop_at[i] = stops[i];
}

/* Each function writes the answer line of its command into out. */
void book(long long t, int start, int end, char* out) {
    if (start < 1 || start > S_ || end < 1 || end > S_) { strcpy(out, "BAD STOP"); return; }
    if (start == end) { strcpy(out, "SAME STOP"); return; }
    int best = -1;
    long long best_pickup = 0;
    for (int i = 0; i < K_; i++) {
        long long from_minute = free_at[i] > t ? free_at[i] : t;
        long long pickup = from_minute + (start - stop_at[i] + S_) % S_;
        if (pickup - t <= W_ && (best < 0 || pickup < best_pickup || (pickup == best_pickup && free_at[i] < free_at[best]))) {
            best = i;
            best_pickup = pickup;
        }
    }
    if (best < 0) { strcpy(out, "NO AUTO"); return; }
    int ride = (end - start + S_) % S_;
    long long fare = (long long)ride * (start > end ? 15 : 10);
    taken++;
    rides_of[best]++;
    money_of[best] += fare;
    free_at[best] = best_pickup + ride;
    stop_at[best] = end;
    sprintf(out, "BOOKED %d %d %lld %lld", taken, best + 1, fare, best_pickup);
}

void where_is(long long t, int a, char* out) {
    if (a < 1 || a > K_) strcpy(out, "NO SUCH AUTO");
    else if (free_at[a - 1] > t) sprintf(out, "BUSY %d %lld", stop_at[a - 1], free_at[a - 1]);
    else sprintf(out, "FREE %d", stop_at[a - 1]);
}

void earn(int a, char* out) {
    if (a < 1 || a > K_) strcpy(out, "NO SUCH AUTO");
    else sprintf(out, "%d %lld", rides_of[a - 1], money_of[a - 1]);
}

int main(void) {
    int s, k, w, q, stops[105];
    if (scanf("%d %d %d %d", &s, &k, &w, &q) != 4) return 0;
    for (int i = 0; i < k; i++) scanf("%d", &stops[i]);
    stand_init(s, k, w, stops);
    while (q--) {
        char command[8], out[100];
        long long t;
        int start, end, a;
        out[0] = 0;
        scanf("%7s", command);
        if (command[0] == 'B') {
            scanf("%lld %d %d", &t, &start, &end);
            book(t, start, end, out);
        } else if (command[0] == 'W') {
            scanf("%lld %d", &t, &a);
            where_is(t, a, out);
        } else {
            scanf("%d", &a);
            earn(a, out);
        }
        puts(out);
    }
    return 0;
}
