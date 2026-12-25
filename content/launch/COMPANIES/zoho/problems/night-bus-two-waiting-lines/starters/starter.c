#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* add your own data and helpers */

void desk_init(int n, int w) {
    /* TODO: your code here */
}

/* Each function writes the answer line of its command into out. */
void book(const char* name, int old, char* out) {
    /* TODO: your code here */
    strcpy(out, "");
}

void cancel_ticket(int i, char* out) {
    /* TODO: your code here */
    strcpy(out, "");
}

void status_of(int i, char* out) {
    /* TODO: your code here */
    strcpy(out, "");
}

void at_place(int k, char* out) {
    /* TODO: your code here */
    strcpy(out, "");
}

void report(char* out) {
    /* TODO: your code here */
    strcpy(out, "");
}

int main(void) {
    int n, w, q;
    if (scanf("%d %d %d", &n, &w, &q) != 3) return 0;
    desk_init(n, w);
    while (q--) {
        char command[10], name[12], out[100];
        int x;
        out[0] = 0;
        scanf("%9s", command);
        if (command[0] == 'B') {
            scanf("%11s %d", name, &x);
            book(name, x, out);
        } else if (command[0] == 'R') {
            report(out);
        } else {
            scanf("%d", &x);
            if (command[0] == 'C') cancel_ticket(x, out);
            else if (command[0] == 'S') status_of(x, out);
            else at_place(x, out);
        }
        puts(out);
    }
    return 0;
}
