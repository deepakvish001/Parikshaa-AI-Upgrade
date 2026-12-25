#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void open_ledger(int n) {
}

/* Every function prints its own output line. */
void cash(int a, long long x) {
    /* TODO: your code here */
}

void send_money(int a, int b, long long x) {
    /* TODO: your code here */
}

void reverse_transfer(int id) {
    /* TODO: your code here */
}

void put_mark(const char* name) {
    /* TODO: your code here */
}

void go_back(const char* name) {
    /* TODO: your code here */
}

void drop_mark(const char* name) {
    /* TODO: your code here */
}

void show_balance(int a) {
    /* TODO: your code here */
}

void show_rich(void) {
    /* TODO: your code here */
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    open_ledger(n);
    while (q--) {
        char command[10], name[8];
        int a, b;
        long long x;
        if (scanf("%9s", command) != 1) break;
        if (strcmp(command, "CASH") == 0) {
            scanf("%d %lld", &a, &x);
            cash(a, x);
        } else if (strcmp(command, "SEND") == 0) {
            scanf("%d %d %lld", &a, &b, &x);
            send_money(a, b, x);
        } else if (strcmp(command, "REVERSE") == 0) {
            scanf("%d", &a);
            reverse_transfer(a);
        } else if (strcmp(command, "MARK") == 0) {
            scanf("%7s", name);
            put_mark(name);
        } else if (strcmp(command, "BACK") == 0) {
            scanf("%7s", name);
            go_back(name);
        } else if (strcmp(command, "DROP") == 0) {
            scanf("%7s", name);
            drop_mark(name);
        } else if (strcmp(command, "BALANCE") == 0) {
            scanf("%d", &a);
            show_balance(a);
        } else {
            show_rich();
        }
    }
    return 0;
}
