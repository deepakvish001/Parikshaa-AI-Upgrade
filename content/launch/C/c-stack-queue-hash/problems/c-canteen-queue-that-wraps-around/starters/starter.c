#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int *chair;
    int cap;
    int head;
    int count;
} Queue;

void queue_init(Queue *q, int cap) {
// TODO: your code here
}

int queue_push(Queue *q, int roll) {
// TODO: your code here
return -1;
}

int queue_push_front(Queue *q, int roll) {
// TODO: your code here
return -1;
}

int queue_pop(Queue *q, int *roll) {
// TODO: your code here
return 0;
}

void queue_free(Queue *q) {
// TODO: your code here
}

int main(void) {
    Queue q = {NULL, 0, 0, 0};
    int cap, m;
    if (scanf("%d %d", &cap, &m) != 2) return 0;
    queue_init(&q, cap);
    while (m--) {
        int op, r = 0;
        if (scanf("%d", &op) != 1) return 0;
        if (op == 3) {
            if (queue_pop(&q, &r)) printf("%d\n", r);
            else puts("empty");
        } else {
            if (scanf("%d", &r) != 1) return 0;
            printf("%d\n", op == 1 ? queue_push(&q, r) : queue_push_front(&q, r));
        }
    }
    printf("%d %d\n", q.head, q.count);
    int shown = 0;
    for (int i = 0; q.chair && i < q.count && i < q.cap; i++, shown++) {
        int at = (q.head + i) % q.cap;
        if (at < 0) break;
        printf(i ? " %d" : "%d", q.chair[at]);
    }
    if (!shown) printf("empty");
    printf("\n");
    queue_free(&q);
    return 0;
}
