#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The train lives in an array with room on both sides: coaches are in train[head..tail-1].
   Attaching at the front writes to head - 1, so the index of a coach never changes while it is attached. */
static int *train;
static int head = 0, tail = 0;
static int at[100001]; /* coach number -> its index in train, or -1 when the coach is not attached */

void attach_front(int x) {
    head--;
    train[head] = x;
    at[x] = head;
}

void attach_back(int x) {
    train[tail] = x;
    at[x] = tail;
    tail++;
}

int detach_front(void) {
    /* Return the coach at the engine end and remove it, or -1 if the train is empty. */
    if (head == tail) return -1;
    int x = train[head];
    at[x] = -1;
    head++;
    return x;
}

int detach_back(void) {
    if (head == tail) return -1;
    tail--;
    int x = train[tail];
    at[x] = -1;
    return x;
}

int position_of(int x) {
    /* Position from the engine, 1-based: how far the coach's index is from head, plus 1. */
    if (at[x] == -1) return -1;
    return at[x] - head + 1;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    train = (int *)calloc(2 * q + 2, sizeof(int));
    head = tail = q + 1;
    for (int i = 0; i <= 100000; i++) at[i] = -1;
    char op[4];
    while (q--) {
        scanf("%3s", op);
        int x;
        if (op[0] == 'F' || op[0] == 'B' || op[0] == 'P') {
            scanf("%d", &x);
            if (op[0] == 'F') attach_front(x);
            else if (op[0] == 'B') attach_back(x);
            else {
                int r = position_of(x);
                if (r == -1) puts("GONE");
                else printf("%d\n", r);
            }
        } else {
            x = (op[0] == 'f') ? detach_front() : detach_back();
            if (x == -1) puts("EMPTY");
            else printf("%d\n", x);
        }
    }
    free(train);
    return 0;
}
