#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int held, notes, depth;
    int* qty;
    int* meds;
    int* olds;
    int* marks;
} StockRegister;

void reg_init(StockRegister* r) {
    r->held = r->notes = r->depth = 0;
    r->qty = (int*)malloc(100001 * sizeof(int));
    for (int i = 0; i <= 100000; i++) r->qty[i] = -1;
    r->meds = (int*)malloc(100001 * sizeof(int));
    r->olds = (int*)malloc(100001 * sizeof(int));
    r->marks = (int*)malloc(100001 * sizeof(int));
}

static void write_qty(StockRegister* r, int med, int value) {
    r->held += (value >= 0) - (r->qty[med] >= 0);
    r->qty[med] = value;
}

static void note_and_write(StockRegister* r, int med, int value) {
    if (r->depth > 0) {
        r->meds[r->notes] = med;
        r->olds[r->notes] = r->qty[med];
        r->notes++;
    }
    write_qty(r, med, value);
}

void reg_set(StockRegister* r, int med, int amount) {
    note_and_write(r, med, amount);
}

void reg_remove(StockRegister* r, int med) {
    note_and_write(r, med, -1);
}

int reg_get(StockRegister* r, int med) {
    return r->qty[med];
}

int reg_stocked(StockRegister* r) {
    return r->held;
}

void reg_begin(StockRegister* r) {
    r->marks[r->depth++] = r->notes;
}

int reg_rollback(StockRegister* r) {
    if (r->depth == 0) return 0;
    int mark = r->marks[--r->depth];
    while (r->notes > mark) {
        r->notes--;
        write_qty(r, r->meds[r->notes], r->olds[r->notes]);
    }
    return 1;
}

int reg_commit(StockRegister* r) {
    if (r->depth == 0) return 0;
    if (--r->depth == 0) r->notes = 0;
    return 1;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    StockRegister reg;
    reg_init(&reg);
    while (q--) {
        char op[10];
        int med, amount;
        scanf("%9s", op);
        if (strcmp(op, "set") == 0) {
            scanf("%d %d", &med, &amount);
            reg_set(&reg, med, amount);
        } else if (strcmp(op, "remove") == 0) {
            scanf("%d", &med);
            reg_remove(&reg, med);
        } else if (strcmp(op, "get") == 0) {
            scanf("%d", &med);
            printf("%d\n", reg_get(&reg, med));
        } else if (strcmp(op, "stocked") == 0) {
            printf("%d\n", reg_stocked(&reg));
        } else if (strcmp(op, "begin") == 0) {
            reg_begin(&reg);
        } else if (strcmp(op, "rollback") == 0) {
            printf("%d\n", reg_rollback(&reg));
        } else {
            printf("%d\n", reg_commit(&reg));
        }
    }
    return 0;
}
