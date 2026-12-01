#include <stdio.h>
#include <string.h>

static int val[50001], nxt[50001];
static int used;

/* Wrong: serve never checks for an empty line. With head = 0 it reads val[0] = 0 and
   prints 0 instead of the word empty. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char op[8];
    while (t--) {
        int q;
        scanf("%d", &q);
        used = 0;
        int head = 0, tail = 0;
        while (q--) {
            scanf("%7s", op);
            if (strcmp(op, "join") == 0) {
                int v;
                scanf("%d", &v);
                used++;
                val[used] = v;
                nxt[used] = 0;
                if (head == 0) head = used;
                else nxt[tail] = used;
                tail = used;
            } else if (strcmp(op, "vip") == 0) {
                int v;
                scanf("%d", &v);
                used++;
                val[used] = v;
                nxt[used] = head;
                head = used;
                if (tail == 0) tail = used;
            } else {
                printf("%d\n", val[head]);
                head = nxt[head];
                if (head == 0) tail = 0;
            }
        }
        if (head == 0) printf("empty\n");
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", val[cur]);
    }
    return 0;
}
