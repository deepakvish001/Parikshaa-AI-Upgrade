#include <stdio.h>
#include <stdlib.h>

/* The line lives in a ring of cap slots: the physical front is slot head, and size people follow it.
   rev = 1 means "about turn" was called an odd number of times: the logical front is the physical back. */
static int cap = 1;
static int *a;
static int head = 0, size = 0, rev = 0;

static void put_at_physical_front(int x) {
    head = (head - 1 + cap) % cap;
    a[head] = x;
}

static void put_at_physical_back(int x) { a[(head + size) % cap] = x; }

void join_front(int x) {
    if (rev) put_at_physical_back(x);
    else put_at_physical_front(x);
    size++;
}

void join_back(int x) {
    if (rev) put_at_physical_front(x);
    else put_at_physical_back(x);
    size++;
}

static int take_physical_front(void) {
    int x = a[head];
    head = (head + 1) % cap;
    size--;
    return x;
}

static int take_physical_back(void) {
    int x = a[(head + size - 1) % cap];
    size--;
    return x;
}

int leave_front(void) {
    /* Remove the person at the logical front and return them, or -1 if the line is empty. */
    if (size == 0) return -1;
    return rev ? take_physical_back() : take_physical_front();
}

int leave_back(void) {
    if (size == 0) return -1;
    return rev ? take_physical_front() : take_physical_back();
}

void about_turn(void) {
    /* O(1): nobody moves, we only swap which end we call the front. */
    rev = !rev;
}

int person_at(long long i) {
    /* The i-th person from the logical front, or -1 if the line is shorter than i. */
    if (i > size) return -1;
    int off = rev ? (int)(size - i) : (int)(i - 1);
    return a[(head + off) % cap];
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    cap = q;
    a = (int *)calloc(cap, sizeof(int));
    char op[4];
    while (q--) {
        scanf("%3s", op);
        if (op[0] == 'F' || op[0] == 'B') {
            int x;
            scanf("%d", &x);
            if (op[0] == 'F') join_front(x);
            else join_back(x);
        } else if (op[0] == 'f' || op[0] == 'b') {
            int x = op[0] == 'f' ? leave_front() : leave_back();
            if (x == -1) puts("EMPTY");
            else printf("%d\n", x);
        } else if (op[0] == 'R') {
            about_turn();
        } else {
            long long i;
            scanf("%lld", &i);
            int x = person_at(i);
            if (x == -1) puts("NONE");
            else printf("%d\n", x);
        }
    }
    free(a);
    return 0;
}
