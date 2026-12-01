#include <stdio.h>
#include <stdlib.h>

/* All digit nodes live in one array pool: node k holds the digit val[k] and the link nxt[k] (-1 = none).
   One input has at most 2 * 10^5 digits, plus at most 10^5 + 1 sum digits and three dummies. */
#define POOL (1 << 19)
static int val[POOL], nxt[POOL];
static int used = 0;

static int new_node(int d) {
    val[used] = d;
    nxt[used] = -1;
    return used++;
}

/* Read len digits in list order (units digit first), build the list and return its head. */
static int read_list(int len) {
    int dummy = new_node(0), tail = dummy;
    for (int i = 0; i < len; i++) {
        int d;
        scanf("%d", &d);
        int k = new_node(d);
        nxt[tail] = k;
        tail = k;
    }
    return nxt[dummy];
}

/* a and b are the heads of two digit lists, units digit first. Returns the head of a new
   list with the digits of the sum, units digit first. */
int add_lists(int a, int b) {
    int dummy = new_node(0), tail = dummy;
    int carry = 0;
    while (a != -1 || b != -1) {
        int s = carry;
        if (a != -1) {
            s += val[a];
            a = nxt[a];
        }
        if (b != -1) {
            s += val[b];
            b = nxt[b];
        }
        carry = s / 10;
        int k = new_node(s % 10);
        nxt[tail] = k;
        tail = k;
    }
    if (carry > 0) {
        int k = new_node(carry);
        nxt[tail] = k;
        tail = k;
    }
    return nxt[dummy];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int la, lb;
        scanf("%d %d", &la, &lb);
        used = 0;
        int a = read_list(la);
        int b = read_list(lb);
        int head = add_lists(a, b);
        for (int k = head; k != -1; k = nxt[k]) {
            putchar('0' + val[k]);
            putchar(nxt[k] != -1 ? ' ' : '\n');
        }
    }
    return 0;
}
