#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int k, start, held;
    int* items;
} CallLog;

void log_init(CallLog* log, int k) {
    log->k = k;
    log->start = 0;
    log->held = 0;
    log->items = (int*)calloc(k, sizeof(int));
}

void log_add(CallLog* log, int number) {
    log->items[(log->start + log->held) % log->k] = number;
    if (log->held < log->k) log->held++;
    else log->start = (log->start + 1) % log->k;
}

int log_at(CallLog* log, int i) {
    if (i > log->held) return -1;
    return log->items[(log->start + log->held - i) % log->k];
}

int log_drop(CallLog* log) {
    if (log->held == 0) return -1;
    int number = log->items[log->start];
    log->start = (log->start + 1) % log->k;
    log->held--;
    return number;
}

int main(void) {
    int q, k;
    if (scanf("%d %d", &q, &k) != 2) return 0;
    CallLog log;
    log_init(&log, k);
    while (q--) {
        char op[8];
        int x;
        scanf("%7s", op);
        if (strcmp(op, "add") == 0) {
            scanf("%d", &x);
            log_add(&log, x);
        } else if (strcmp(op, "at") == 0) {
            scanf("%d", &x);
            printf("%d\n", log_at(&log, x));
        } else {
            printf("%d\n", log_drop(&log));
        }
    }
    return 0;
}
