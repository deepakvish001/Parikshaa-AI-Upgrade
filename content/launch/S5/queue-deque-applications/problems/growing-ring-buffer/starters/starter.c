#include <stdio.h>
#include <stdlib.h>

/* The ring: slots (size cap), front = slot of the oldest item, count = items stored. 0 marks a free slot. */
int *slots;
int cap = 0, front = 0, count = 0;
long long copies = 0; /* items copied by all the growths so far */

/* Make a ring twice as big and copy the items in queue order into slots 0..count-1; front becomes 0. */
void grow(void) {
    /* TODO: your code here */
}

/* Add x at the rear. If the ring is full, grow it first. */
void push_item(int x) {
    /* TODO: your code here */
}

/* Remove the oldest item, free its slot and return it, or return -1 if the ring is empty. */
int pop_item(void) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
