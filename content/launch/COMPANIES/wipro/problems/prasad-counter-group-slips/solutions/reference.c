#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* join: the next person, of group g, arrives. serve: the person served, or -1. */
#define SPOTS (1 << 19)
static int cap, people, slips, head;
static int slip_group[100005], written[100005], first_person[100005], last_person[100005];
static int after[100005];
static int key[SPOTS], newest[SPOTS];

static int spot(int g) {
    unsigned at = ((unsigned)g * 2654435761u) >> 13;
    while (key[at] && key[at] != g) at = (at + 1) & (SPOTS - 1);
    key[at] = g;
    return (int)at;
}

void slip_line_start(int k) {
    cap = k;
    head = 1;
}

void slip_line_join(int g) {
    int person = ++people;
    int at = spot(g);
    int s = newest[at];
    if (s == 0 || written[s] == cap || first_person[s] == 0) {
        s = ++slips;
        slip_group[s] = g;
        newest[at] = s;
    }
    written[s]++;
    if (first_person[s] == 0) first_person[s] = person;
    else after[last_person[s]] = person;
    last_person[s] = person;
}

int slip_line_serve(void) {
    if (head > slips) return -1;
    int who = first_person[head];
    first_person[head] = after[who];
    if (first_person[head] == 0) head++;
    return who;
}

int main(void) {
    int q, k;
    if (scanf("%d %d", &q, &k) != 2) return 0;
    slip_line_start(k);
    while (q--) {
        char command;
        if (scanf(" %c", &command) != 1) break;
        if (command == 'J') {
            int g;
            if (scanf("%d", &g) != 1) break;
            slip_line_join(g);
        } else {
            printf("%d\n", slip_line_serve());
        }
    }
    return 0;
}
