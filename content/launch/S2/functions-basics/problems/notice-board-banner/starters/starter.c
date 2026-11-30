#include <stdio.h>

/* Print one row of w '#' characters. */
void print_full_row(int w) {
    /* TODO: your code here */
}

/* Print '#', then w - 2 dots, then '#'. If w is 1, print only one '#'. */
void print_hollow_row(int w) {
    /* TODO: your code here */
}

/* Print the whole box: a full row on top, hollow rows in the middle,
   and a full row at the bottom (only if h is 2 or more). */
void print_box(int w, int h) {
    /* TODO: your code here */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int w, h;
        scanf("%d %d", &w, &h);
        print_box(w, h);
    }
    return 0;
}
