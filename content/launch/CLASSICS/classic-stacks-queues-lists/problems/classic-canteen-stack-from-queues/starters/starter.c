#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The only tool you may use: a ring queue. */
#define ROOM 4096
typedef struct { int items[ROOM]; int head, count; } MessQueue;
static void q_push(MessQueue* q, int x) { q->items[(q->head + q->count++) % ROOM] = x; }
static int q_pop(MessQueue* q) { int x = q->items[q->head]; q->head = (q->head + 1) % ROOM; q->count--; return x; }
static int q_front(const MessQueue* q) { return q->items[q->head]; }
static int q_size(const MessQueue* q) { return q->count; }

typedef struct { MessQueue q; } MyStack;

static void stack_push(MyStack* s, int x) {
    /* TODO: your code here */
    (void)s;
    (void)x;
}

static int stack_pop(MyStack* s) {
    /* TODO: your code here */
    (void)s;
    return -1;
}

static int stack_top(MyStack* s) {
    /* TODO: your code here */
    (void)s;
    return -1;
}

static int stack_empty(MyStack* s) {
    /* TODO: your code here */
    (void)s;
    return 1;
}

static MyStack stack;

int main(void) {
    int count;
    if (scanf("%d", &count) != 1) return 0;
    while (count--) {
        char word[8];
        if (scanf("%7s", word) != 1) break;
        if (word[0] == 'e') puts(stack_empty(&stack) ? "yes" : "no");
        else if (word[0] == 't') printf("%d\n", stack_top(&stack));
        else if (word[1] == 'o') printf("%d\n", stack_pop(&stack));
        else {
            int x;
            if (scanf("%d", &x) != 1) break;
            stack_push(&stack, x);
        }
    }
    return 0;
}
