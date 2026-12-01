#include <stdio.h>

/* Print m minutes as H:MM on one line, for example 65 -> 1:05.
   This function returns nothing. */
void print_time(int m) {
    /* TODO: your code here */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int m;
        scanf("%d", &m);
        print_time(m);
    }
    return 0;
}
