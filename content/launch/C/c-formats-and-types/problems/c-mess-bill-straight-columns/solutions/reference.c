#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void print_row(int room, const char *name, int amount) {
    printf("|%04d|%-10s|%+7d|\n", room, name, amount);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        int room, amount;
        char name[16];
        if (scanf("%d %10s %d", &room, name, &amount) != 3) return 0;
        print_row(room, name, amount);
    }
    return 0;
}
