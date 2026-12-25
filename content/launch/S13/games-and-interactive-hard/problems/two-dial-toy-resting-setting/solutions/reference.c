#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int rules[2000][4], rule_count, presses = 0;

/* one press of the button from the setting (x, y); writes the two new numbers */
void ask(int x, int y, int* left, int* right) {
    if (presses == 900) {
        printf("Too many questions\n");
        exit(0);
    }
    presses++;
    *left = *right = 1;
    for (int i = 0; i < rule_count; i++) {
        if (x >= rules[i][0] && y >= rules[i][1]) {
            if (rules[i][2] > *left) *left = rules[i][2];
            if (rules[i][3] > *right) *right = rules[i][3];
        }
    }
}

/* Write a setting that ask leaves as it is. Call ask at most 900 times. */
void find_resting(int n, int* rest_x, int* rest_y) {
    int x_low = 1, x_high = n, y_low = 1, y_high = n;
    while (1) {
        int y = (y_low + y_high) / 2;
        int low = x_low, high = x_high, x, left, right;
        while (1) {
            x = (low + high) / 2;
            ask(x, y, &left, &right);
            if (left == x) break;
            if (left > x) low = x + 1;
            else high = x - 1;
        }
        if (right == y) {
            *rest_x = x;
            *rest_y = y;
            return;
        }
        if (right > y) {
            x_low = x;
            y_low = y + 1;
        } else {
            x_high = x;
            y_high = y - 1;
        }
    }
}

int main(void) {
    int n, x, y;
    if (scanf("%d %d", &n, &rule_count) != 2) return 0;
    for (int i = 0; i < rule_count; i++)
        for (int j = 0; j < 4; j++)
            if (scanf("%d", &rules[i][j]) != 1) return 0;
    find_resting(n, &x, &y);
    printf("%d %d\n", x, y);
    return 0;
}
