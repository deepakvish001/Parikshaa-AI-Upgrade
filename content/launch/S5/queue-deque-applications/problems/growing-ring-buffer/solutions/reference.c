#include <stdio.h>
#include <stdlib.h>

/* The ring: slots (size cap), front = slot of the oldest item, count = items stored. 0 marks a free slot. */
static int *slots;
static int cap = 0, front = 0, count = 0;
static long long copies = 0; /* items copied by all the growths so far */

void grow(void) {
    /* Make a ring twice as big and copy the items in queue order into slots 0..count-1. */
    int *bigger = (int *)calloc(2 * cap, sizeof(int));
    for (int i = 0; i < count; i++) bigger[i] = slots[(front + i) % cap];
    copies += count;
    free(slots);
    slots = bigger;
    cap = 2 * cap;
    front = 0;
}

void push_item(int x) {
    if (count == cap) grow();
    int rear = (front + count) % cap;
    slots[rear] = x;
    count++;
}

int pop_item(void) {
    /* Return the oldest item and free its slot, or -1 if the ring is empty. */
    if (count == 0) return -1;
    int x = slots[front];
    slots[front] = 0;
    front = (front + 1) % cap;
    count--;
    return x;
}

int main(void) {
    int q;
    if (scanf("%d %d", &cap, &q) != 2) return 0;
    slots = (int *)calloc(cap, sizeof(int));
    char op[4];
    while (q--) {
        scanf("%3s", op);
        if (op[0] == 'P') {
            int x;
            scanf("%d", &x);
            push_item(x);
        } else {
            int x = pop_item();
            if (x == -1) puts("EMPTY");
            else printf("%d\n", x);
        }
    }
    printf("%d %d %lld\n", cap, front, copies);
    for (int i = 0; i < cap; i++) {
        if (i) putchar(' ');
        if (slots[i] == 0) putchar('.');
        else printf("%d", slots[i]);
    }
    putchar('\n');
    free(slots);
    return 0;
}
