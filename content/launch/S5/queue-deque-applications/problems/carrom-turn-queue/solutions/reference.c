#include <stdio.h>
#include <stdlib.h>

/* The turn order is a queue of tickets (player, stamp), kept as two parallel rings of ints.
   A player who leaves is not searched for: their stamp is cleared, and their old ticket is thrown away later,
   when it reaches the front. stamp_of[x] is the stamp of x's current ticket, or 0 if x is not in the line.
   The line never holds more than q tickets, so a ring of q + 1 slots is enough. */
static int *who, *tag;
static int head = 0, size = 0, cap;
static int stamp_of[100001];
static int clock_now = 0;

static void push_ticket(int x, int s) {
    int at = (head + size) % cap;
    who[at] = x;
    tag[at] = s;
    size++;
}

void join_player(int x) {
    clock_now++;
    stamp_of[x] = clock_now;
    push_ticket(x, clock_now);
}

void leave_player(int x) { stamp_of[x] = 0; }

static void clean_front(void) {
    /* Throw away tickets at the front that no longer belong to a player in the line. */
    while (size > 0 && stamp_of[who[head]] != tag[head]) {
        head = (head + 1) % cap;
        size--;
    }
}

int take_turn(void) {
    /* The front player plays and goes to the back with the same ticket. Return them, or -1 if nobody is there. */
    clean_front();
    if (size == 0) return -1;
    int x = who[head], s = tag[head];
    head = (head + 1) % cap;
    size--;
    push_ticket(x, s);
    return x;
}

int next_player(void) {
    clean_front();
    return size == 0 ? -1 : who[head];
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    cap = q + 1;
    who = (int *)malloc(sizeof(int) * cap);
    tag = (int *)malloc(sizeof(int) * cap);
    char op[4];
    while (q--) {
        scanf("%3s", op);
        if (op[0] == 'J' || op[0] == 'L') {
            int x;
            scanf("%d", &x);
            if (op[0] == 'J') join_player(x);
            else leave_player(x);
        } else {
            int x = op[0] == 'T' ? take_turn() : next_player();
            if (x == -1) puts("EMPTY");
            else printf("%d\n", x);
        }
    }
    free(who);
    free(tag);
    return 0;
}
