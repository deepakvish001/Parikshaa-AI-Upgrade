#include <stdio.h>
#include <stdlib.h>

/* Suggested state: a queue of tickets (player, stamp) as two parallel rings who[] and tag[] of q + 1 slots,
   and stamp_of[x] = the stamp of x's current ticket (0 if x is not in the line). */
int *who, *tag;
int head = 0, size = 0, cap;
int stamp_of[100001];
int clock_now = 0;

/* Player x joins at the back of the turn order. */
void join_player(int x) {
    /* TODO: your code here */
}

/* Player x leaves the line (x is in the line). Must not search the line. */
void leave_player(int x) {
    /* TODO: your code here */
}

/* The front player plays one turn and goes to the back. Return them, or -1 if the line is empty. */
int take_turn(void) {
    /* TODO: your code here */
    return -1;
}

/* Return the player whose turn is next, or -1 if the line is empty. */
int next_player(void) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
