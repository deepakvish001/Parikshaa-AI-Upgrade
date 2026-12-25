#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long bal[100005];
int size = 1;
int tree[1 << 19];
int send_from[50005], send_to[50005], send_done[50005], send_count = 0;
long long send_x[50005];
int log_kind[100005], log_id[100005], log_length = 0;
char mark_name[50005][8];
int mark_length[50005], mark_count = 0;

void change(int a, long long by) {
    bal[a] += by;
    for (int node = (size + a - 1) / 2; node > 0; node /= 2) {
        int left = tree[2 * node], right = tree[2 * node + 1];
        tree[node] = right && bal[right] > bal[left] ? right : left;
    }
}

/* Marks are at most 50000 and lookups scan from the newest, through a small hash chain. */
int head[65536], older[50005];

unsigned slot_of(const char* s) {
    unsigned h = 0;
    while (*s) h = h * 31 + (unsigned char)*s++;
    return h & 65535;
}

int find_mark(const char* name) {
    for (int i = head[slot_of(name)] - 1; i >= 0; i = older[i] - 1)
        if (strcmp(mark_name[i], name) == 0) return i;
    return -1;
}

void cut_marks(int keep) {
    while (mark_count > keep) {
        mark_count--;
        head[slot_of(mark_name[mark_count])] = older[mark_count];
    }
}

void open_ledger(int n) {
    while (size < n) size *= 2;
    for (int i = 0; i < n; i++) tree[size + i] = i + 1;
    for (int node = size - 1; node > 0; node--) tree[node] = tree[2 * node];
}

/* Every function prints its own output line. */
void cash(int a, long long x) {
    change(a, x);
    printf("%lld\n", bal[a]);
}

void send_money(int a, int b, long long x) {
    if (a == b) puts("ERROR same_account");
    else if (bal[a] < x) puts("ERROR low_balance");
    else {
        change(a, -x);
        change(b, x);
        send_from[send_count] = a;
        send_to[send_count] = b;
        send_x[send_count] = x;
        send_done[send_count] = 1;
        log_kind[log_length] = 0;
        log_id[log_length++] = send_count++;
        printf("OK %d\n", send_count);
    }
}

void reverse_transfer(int id) {
    int i = id - 1;
    if (i >= send_count || !send_done[i]) puts("ERROR no_transfer");
    else if (bal[send_to[i]] < send_x[i]) puts("ERROR low_balance");
    else {
        change(send_to[i], -send_x[i]);
        change(send_from[i], send_x[i]);
        send_done[i] = 0;
        log_kind[log_length] = 1;
        log_id[log_length++] = i;
        puts("OK");
    }
}

void put_mark(const char* name) {
    unsigned h = slot_of(name);
    strcpy(mark_name[mark_count], name);
    mark_length[mark_count] = log_length;
    older[mark_count] = head[h];
    head[h] = ++mark_count;
    puts("OK");
}

void go_back(const char* name) {
    int at = find_mark(name), undone = 0;
    if (at < 0) {
        puts("ERROR no_mark");
        return;
    }
    cut_marks(at + 1);
    while (log_length > mark_length[at]) {
        log_length--;
        int i = log_id[log_length], kind = log_kind[log_length];
        long long x = kind == 0 ? send_x[i] : -send_x[i];
        change(send_to[i], -x);
        change(send_from[i], x);
        send_done[i] = kind;
        undone++;
    }
    printf("OK %d\n", undone);
}

void drop_mark(const char* name) {
    int at = find_mark(name);
    if (at < 0) puts("ERROR no_mark");
    else {
        cut_marks(at);
        puts("OK");
    }
}

void show_balance(int a) {
    printf("%lld\n", bal[a]);
}

void show_rich(void) {
    printf("%d %lld\n", tree[1], bal[tree[1]]);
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
