#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no classes: the academy is this state and the functions below; each writes its reply into out. */
#define LIMIT 100005
#define ROOM 30005
enum { NONE, HELD, PAID, WAITING, EXPIRED, BUMPED, CANCELLED };
static long long hold, ends[LIMIT];
static int free_nets, state[LIMIT], prio[LIMIT], total[7];
static int due[ROOM], due_head, due_tail;
static int stacks[4][ROOM], height[4];
static int queues[4][ROOM], head[4], tail[4];

static void move_to(int x, int s) {
    if (state[x] != NONE) total[state[x]]--;
    state[x] = s;
    total[s]++;
}

static void start_hold(int x, long long at) {
    move_to(x, HELD);
    ends[x] = at + hold;
    due[due_tail++] = x;
    stacks[prio[x]][height[prio[x]]++] = x;
}

static void release_net(long long at) {
    for (int p = 3; p >= 1; p--) {
        while (head[p] < tail[p]) {
            int x = queues[p][head[p]++];
            if (state[x] == WAITING) {
                start_hold(x, at);
                return;
            }
        }
    }
    free_nets++;
}

static void advance(long long t) {
    while (due_head < due_tail && ends[due[due_head]] <= t) {
        int x = due[due_head++];
        if (state[x] == HELD) {
            move_to(x, EXPIRED);
            release_net(ends[x]);
        }
    }
}

static void academy_init(int c, long long h) {
    free_nets = c;
    hold = h;
}

static void academy_book(long long t, int x, int pr, char *out) {
    advance(t);
    if (state[x] != NONE) { strcpy(out, "ERR DUPLICATE"); return; }
    prio[x] = pr;
    if (free_nets > 0) {
        free_nets--;
        start_hold(x, t);
        strcpy(out, "HELD");
        return;
    }
    for (int low = 1; low < pr; low++) {
        while (height[low] > 0 && state[stacks[low][height[low] - 1]] != HELD) height[low]--;
        if (height[low] > 0) {
            int victim = stacks[low][--height[low]];
            move_to(victim, BUMPED);
            start_hold(x, t);
            sprintf(out, "HELD BUMPED %d", victim);
            return;
        }
    }
    move_to(x, WAITING);
    queues[pr][tail[pr]++] = x;
    strcpy(out, "WAITING");
}

static void academy_pay(long long t, int x, char *out) {
    advance(t);
    if (state[x] == NONE) { strcpy(out, "ERR NO_BOOKING"); return; }
    if (state[x] != HELD) { strcpy(out, "ERR NOT_HELD"); return; }
    move_to(x, PAID);
    strcpy(out, "OK");
}

static void academy_cancel(long long t, int x, char *out) {
    advance(t);
    int was = state[x];
    if (was == NONE) { strcpy(out, "ERR NO_BOOKING"); return; }
    if (was != HELD && was != PAID && was != WAITING) { strcpy(out, "ERR NOT_ACTIVE"); return; }
    move_to(x, CANCELLED);
    if (was != WAITING) release_net(t);
    strcpy(out, "OK");
}

static void academy_status(long long t, int x, char *out) {
    advance(t);
    const char *words[] = {"ERR NO_BOOKING", "HELD", "PAID", "WAITING", "EXPIRED", "BUMPED", "CANCELLED"};
    strcpy(out, words[state[x]]);
}

static void academy_report(long long t, char *out) {
    advance(t);
    sprintf(out, "%d %d %d %d %d", total[HELD], total[PAID], total[WAITING], total[EXPIRED], total[BUMPED]);
}

int main(void) {
    int c, q, x, pr;
    long long h, t;
    char cmd[16], out[64];
    if (scanf("%d %lld %d", &c, &h, &q) != 3) return 0;
    academy_init(c, h);
    while (q--) {
        x = 0;
        if (scanf("%15s %lld", cmd, &t) != 2) return 0;
        if (strcmp(cmd, "REPORT") && scanf("%d", &x) != 1) return 0;
        if (!strcmp(cmd, "BOOK")) { if (scanf("%d", &pr) != 1) return 0; academy_book(t, x, pr, out); }
        else if (!strcmp(cmd, "PAY")) academy_pay(t, x, out);
        else if (!strcmp(cmd, "CANCEL")) academy_cancel(t, x, out);
        else if (!strcmp(cmd, "STATUS")) academy_status(t, x, out);
        else academy_report(t, out);
        puts(out);
    }
    return 0;
}
