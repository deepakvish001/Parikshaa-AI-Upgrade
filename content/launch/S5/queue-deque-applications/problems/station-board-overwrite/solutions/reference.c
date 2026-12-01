#include <stdio.h>
#include <stdlib.h>

static int n;
static int *slots;
static int front = 0, count = 0;

void add_number(int x) {
    /* The next free slot is front + count, wrapped with % n. */
    int rear = (front + count) % n;
    slots[rear] = x;
    if (count == n) {
        /* Full: rear was the oldest number's slot, so x replaced it and the oldest is now the next slot. */
        front = (front + 1) % n;
    } else {
        count++;
    }
}

int drop_oldest(void) {
    /* Return the oldest number and remove it, or -1 when the board is empty. */
    if (count == 0) return -1;
    int x = slots[front];
    front = (front + 1) % n;
    count--;
    return x;
}

int kth_oldest(long long k) {
    /* Only the count numbers from front are real; a bigger k has no answer. */
    if (k > count) return -1;
    int slot = (int)((front + k - 1) % n);
    return slots[slot];
}

int main(void) {
    int q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    slots = (int *)calloc(n, sizeof(int));
    char op[4];
    while (q--) {
        scanf("%3s", op);
        if (op[0] == 'A') {
            int x;
            scanf("%d", &x);
            add_number(x);
        } else if (op[0] == 'D') {
            int x = drop_oldest();
            if (x == -1) puts("EMPTY");
            else printf("%d\n", x);
        } else {
            long long k;
            scanf("%lld", &k);
            int x = kth_oldest(k);
            if (x == -1) puts("NONE");
            else printf("%d\n", x);
        }
    }
    if (count == 0) printf("EMPTY");
    for (int i = 0; i < count; i++) printf(i ? " %d" : "%d", slots[(front + i) % n]);
    printf("\n");
    free(slots);
    return 0;
}
