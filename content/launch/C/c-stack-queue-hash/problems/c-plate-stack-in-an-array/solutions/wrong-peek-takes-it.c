#include <stdio.h>

typedef struct {
    int item[101];
    int cap;
    int size;
} Rack;

void rack_init(Rack *r, int cap) {
    r->cap = cap;
    r->size = 0;
}

int rack_push(Rack *r, int plate) {
    if (r->size >= r->cap) return 0;
    r->item[r->size++] = plate;
    return 1;
}

int rack_pop(Rack *r, int *plate) {
    if (r->size == 0) return 0;
    *plate = r->item[--r->size];
    return 1;
}

int rack_peek(const Rack *r, int *plate) {
    if (r->size == 0) return 0;
    *plate = r->item[r->size - 1];
    ((Rack *)r)->size--;
    return 1;
}

int main(void) {
    Rack rack = {{0}, 0, 0};
    int cap, q;
    if (scanf("%d %d", &cap, &q) != 2) return 0;
    rack_init(&rack, cap);
    while (q--) {
        int op, x = 0;
        if (scanf("%d", &op) != 1) return 0;
        if (op == 1) {
            if (scanf("%d", &x) != 1) return 0;
            puts(rack_push(&rack, x) ? "ok" : "full");
        } else {
            int got = op == 2 ? rack_pop(&rack, &x) : rack_peek(&rack, &x);
            if (got) printf("%d\n", x);
            else puts("empty");
        }
    }
    Rack copy = rack;
    int x = 0, shown = 0;
    while (shown <= 101 && rack_pop(&copy, &x)) {
        printf(shown ? " %d" : "%d", x);
        shown++;
    }
    if (!shown) printf("empty");
    printf("\n%d\n", rack.size);
    return 0;
}
