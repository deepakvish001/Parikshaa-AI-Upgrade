#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Every function prints its own output line. */
void add_member(const char* name) {
    /* TODO: your code here */
}

void add_bill(const char* payer, long long amount, int k, char people[][12]) {
    /* TODO: your code here */
}

void cancel_bill(int id) {
    /* TODO: your code here */
}

void pay(const char* a, const char* b, long long x) {
    /* TODO: your code here */
}

void show_balance(const char* name) {
    /* TODO: your code here */
}

void show_top(void) {
    /* TODO: your code here */
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        char command[10], a[12], b[12], people[6][12];
        long long x;
        int k, id;
        if (scanf("%9s", command) != 1) break;
        if (strcmp(command, "ADD") == 0) {
            scanf("%11s", a);
            add_member(a);
        } else if (strcmp(command, "BILL") == 0) {
            scanf("%11s %lld %d", a, &x, &k);
            for (int i = 0; i < k; i++) scanf("%11s", people[i]);
            add_bill(a, x, k, people);
        } else if (strcmp(command, "CANCEL") == 0) {
            scanf("%d", &id);
            cancel_bill(id);
        } else if (strcmp(command, "PAY") == 0) {
            scanf("%11s %11s %lld", a, b, &x);
            pay(a, b, x);
        } else if (strcmp(command, "BALANCE") == 0) {
            scanf("%11s", a);
            show_balance(a);
        } else {
            show_top();
        }
    }
    return 0;
}
