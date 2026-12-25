#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int books[100000];
    int run[100000];
    int top;
} Desk;

/* Returns the run of the day that has just arrived. */
int desk_add_day(Desk* desk, int books) {
    int run = 1;
    while (desk->top > 0 && desk->books[desk->top - 1] <= books) {
        run += desk->run[--desk->top];
    }
    desk->books[desk->top] = books;
    desk->run[desk->top] = run;
    desk->top++;
    return run;
}

int main(void) {
    static Desk desk;
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        int books;
        if (scanf("%d", &books) != 1) return 0;
        printf(i ? " %d" : "%d", desk_add_day(&desk, books));
    }
    printf("\n");
    return 0;
}
