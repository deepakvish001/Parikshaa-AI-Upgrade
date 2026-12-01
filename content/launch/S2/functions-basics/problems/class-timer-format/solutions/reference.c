#include <stdio.h>

/* A void function: it prints one line and returns nothing.
   %02d prints at least 2 digits, with a leading zero when needed. */
void print_time(int m) {
    int hours = m / 60;
    int minutes = m % 60;
    printf("%d:%02d\n", hours, minutes);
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
