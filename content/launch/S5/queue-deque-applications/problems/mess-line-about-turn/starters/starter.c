#include <stdio.h>
#include <stdlib.h>

/* Suggested state: a ring a of cap slots (cap = q is enough), the physical front slot head, size people,
   and rev = 1 when the line has turned round an odd number of times. */
int cap = 1;
int *a;
int head = 0, size = 0, rev = 0;

/* Student x joins at the end the counter is serving now. */
void join_front(int x) {
    /* TODO: your code here */
}

/* Student x joins at the far end of the line. */
void join_back(int x) {
    /* TODO: your code here */
}

/* The student at the front is served and leaves: return them, or -1 if the line is empty. */
int leave_front(void) {
    /* TODO: your code here */
    return -1;
}

/* The student at the far end leaves: return them, or -1 if the line is empty. */
int leave_back(void) {
    /* TODO: your code here */
    return -1;
}

/* The counter moves to the other end of the line: the front becomes the back. Must be O(1). */
void about_turn(void) {
    /* TODO: your code here */
}

/* Return the i-th student from the front, or -1 if fewer than i are in the line. */
int person_at(long long i) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
