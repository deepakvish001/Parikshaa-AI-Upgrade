#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Halt where the walk from head enters its circle, or 0 if the road ends. */
static int entry_halt(const int* nxt, int head) {
    int slow = head, fast = head;
    while (1) {
        if (fast == 0 || nxt[fast] == 0) return 0;
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
        if (fast != 0 && slow == fast) break;
    }
    slow = head;
    while (slow != fast) {
        slow = nxt[slow];
        fast = nxt[fast];
    }
    return slow;
}

static int steps_to(const int* nxt, int head, int stop) {
    int steps = 0;
    while (head != stop) {
        head = nxt[head];
        steps++;
    }
    return steps;
}
/* nxt[h] is the halt after h, 0 if the road ends. nxt[0] is unused. */
int first_shared(const int* nxt, int a, int b) {
    int in_a = entry_halt(nxt, a), in_b = entry_halt(nxt, b);
    if ((in_a == 0) != (in_b == 0)) return 0;
    if (in_a != in_b) {
        int at = nxt[in_a];
        while (at != in_a && at != in_b) at = nxt[at];
        return at == in_b ? in_a : 0;
    }
    int extra = steps_to(nxt, a, in_a) - steps_to(nxt, b, in_b);
    int x = a, y = b;
    while (extra > 0) {
        x = nxt[x];
        extra--;
    }
    while (extra < 0) {
        y = nxt[y];
        extra++;
    }
    while (x != y) {
        x = nxt[x];
        y = nxt[y];
    }
    return x;
}

int main(void) {
    static int nxt[100005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, a, b;
        if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
        nxt[0] = 0;
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        printf("%d\n", first_shared(nxt, a, b));
    }
    return 0;
}
