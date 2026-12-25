#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int payer, k, alive;
    long long amount, share[6];
    int who[6], extra[6];
} Bill;

char names[100][12];
int members = 0;
long long balance[100];
int carried[100];
Bill bills[30005];
int bill_count = 0;

int member_of(const char* name) {
    for (int i = 0; i < members; i++)
        if (strcmp(names[i], name) == 0) return i;
    return -1;
}

/* Every function prints its own output line. */
void add_member(const char* name) {
    if (member_of(name) >= 0) {
        puts("ERROR exists");
        return;
    }
    strcpy(names[members++], name);
    puts("OK");
}

void add_bill(const char* payer, long long amount, int k, char people[][12]) {
    int p = member_of(payer), w[6];
    for (int i = 0; i < k; i++) {
        w[i] = member_of(people[i]);
        if (w[i] < 0) p = -1;
    }
    if (p < 0) {
        puts("ERROR unknown");
        return;
    }
    for (int i = 0; i < k; i++)
        for (int j = 0; j < i; j++)
            if (w[i] == w[j]) {
                puts("ERROR repeat");
                return;
            }
    Bill* b = &bills[bill_count++];
    b->payer = p;
    b->k = k;
    b->alive = 1;
    b->amount = amount;
    for (int i = 0; i < k; i++) {
        int rank = 0;
        for (int j = 0; j < k; j++)
            if (carried[w[j]] < carried[w[i]] || (carried[w[j]] == carried[w[i]] && w[j] < w[i])) rank++;
        b->who[i] = w[i];
        b->extra[i] = rank < amount % k ? 1 : 0;
    }
    balance[p] += amount;
    printf("BILL %d", bill_count);
    for (int i = 0; i < k; i++) {
        b->share[i] = amount / k + b->extra[i];
        balance[w[i]] -= b->share[i];
        printf(" %lld", b->share[i]);
    }
    for (int i = 0; i < k; i++) carried[w[i]] += b->extra[i];
    printf("\n");
}

void cancel_bill(int id) {
    if (id > bill_count || !bills[id - 1].alive) {
        puts("ERROR no_bill");
        return;
    }
    Bill* b = &bills[id - 1];
    b->alive = 0;
    balance[b->payer] -= b->amount;
    for (int i = 0; i < b->k; i++) {
        balance[b->who[i]] += b->share[i];
        carried[b->who[i]] -= b->extra[i];
    }
    puts("OK");
}

void pay(const char* a, const char* b, long long x) {
    int i = member_of(a), j = member_of(b);
    if (i < 0 || j < 0) puts("ERROR unknown");
    else if (i == j || -balance[i] < x || balance[j] < x) puts("ERROR not_allowed");
    else {
        balance[i] += x;
        balance[j] -= x;
        puts("OK");
    }
}

void show_balance(const char* name) {
    int i = member_of(name);
    if (i < 0) puts("ERROR unknown");
    else printf("%lld\n", balance[i]);
}

void show_top(void) {
    long long worst = 0;
    int w = -1;
    for (int i = 0; i < members; i++)
        if (balance[i] < worst) {
            worst = balance[i];
            w = i;
        }
    if (w < 0) puts("NONE");
    else printf("%s %lld\n", names[w], -worst);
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
