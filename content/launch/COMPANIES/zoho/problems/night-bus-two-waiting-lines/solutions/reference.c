#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIZE (1 << 16)
static int tree[2][SIZE + 1], total[2];
static int N_, W_, next_seat = 1, confirmed = 0, cancelled = 0, count_ = 0;
static int freed[50005], freed_n = 0, senior_of[50005], seat_of[50005];
static char state_of[50005], name_of[50005][12];

static void change(int g, int i, int d) {
    total[g] += d;
    for (; i <= SIZE; i += i & -i) tree[g][i] += d;
}

static int kth(int g, int k) {
    int i = 0;
    for (int step = SIZE; step; step >>= 1)
        if (i + step <= SIZE && tree[g][i + step] < k) {
            i += step;
            k -= tree[g][i];
        }
    return i + 1;
}

static int place(int i) {
    int g = senior_of[i], s = g ? 0 : total[1];
    for (int j = i; j; j &= j - 1) s += tree[g][j];
    return s;
}

static void push_seat(int seat) {
    int i = freed_n++;
    while (i && freed[(i - 1) / 2] > seat) {
        freed[i] = freed[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    freed[i] = seat;
}

static int pop_seat(void) {
    int top = freed[0], last = freed[--freed_n], i = 0;
    while (2 * i + 1 < freed_n) {
        int c = 2 * i + 1;
        if (c + 1 < freed_n && freed[c + 1] < freed[c]) c++;
        if (freed[c] >= last) break;
        freed[i] = freed[c];
        i = c;
    }
    freed[i] = last;
    return top;
}

void desk_init(int n, int w) {
    N_ = n;
    W_ = w;
}

/* Each function writes the answer line of its command into out. */
void book(const char* name, int old, char* out) {
    int seat = 0;
    if (freed_n) seat = pop_seat();
    else if (next_seat <= N_) seat = next_seat++;
    else if (total[0] + total[1] >= W_) { strcpy(out, "SOLD OUT"); return; }
    int i = ++count_;
    strcpy(name_of[i], name);
    senior_of[i] = old;
    seat_of[i] = seat;
    state_of[i] = seat ? 'C' : 'W';
    if (seat) {
        confirmed++;
        sprintf(out, "CONFIRMED %d %d", i, seat);
        return;
    }
    change(old, i, 1);
    sprintf(out, "WAITING %d %d", i, place(i));
}

void cancel_ticket(int i, char* out) {
    if (i > count_) { strcpy(out, "NOT FOUND"); return; }
    if (state_of[i] == 'X') { strcpy(out, "ALREADY CANCELLED"); return; }
    char before = state_of[i];
    state_of[i] = 'X';
    cancelled++;
    sprintf(out, "CANCELLED %d", i);
    if (before == 'W') { change(senior_of[i], i, -1); return; }
    confirmed--;
    int seat = seat_of[i];
    if (total[0] + total[1] == 0) { push_seat(seat); return; }
    int g = total[1] ? 1 : 0;
    int first = kth(g, 1);
    change(g, first, -1);
    state_of[first] = 'C';
    seat_of[first] = seat;
    confirmed++;
    sprintf(out, "CANCELLED %d MOVED %d %d", i, first, seat);
}

void status_of(int i, char* out) {
    if (i > count_) strcpy(out, "NOT FOUND");
    else if (state_of[i] == 'C') sprintf(out, "CONFIRMED %d", seat_of[i]);
    else if (state_of[i] == 'W') sprintf(out, "WAITING %d", place(i));
    else strcpy(out, "CANCELLED");
}

void at_place(int k, char* out) {
    if (k > total[0] + total[1]) { strcpy(out, "NOBODY"); return; }
    int i = k <= total[1] ? kth(1, k) : kth(0, k - total[1]);
    sprintf(out, "%d %s", i, name_of[i]);
}

void report(char* out) {
    sprintf(out, "%d %d %d", confirmed, total[0] + total[1], cancelled);
}

int main(void) {
    int n, w, q;
    if (scanf("%d %d %d", &n, &w, &q) != 3) return 0;
    desk_init(n, w);
    while (q--) {
        char command[10], name[12], out[100];
        int x;
        out[0] = 0;
        scanf("%9s", command);
        if (command[0] == 'B') {
            scanf("%11s %d", name, &x);
            book(name, x, out);
        } else if (command[0] == 'R') {
            report(out);
        } else {
            scanf("%d", &x);
            if (command[0] == 'C') cancel_ticket(x, out);
            else if (command[0] == 'S') status_of(x, out);
            else at_place(x, out);
        }
        puts(out);
    }
    return 0;
}
