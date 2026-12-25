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
    /* TODO: your code here */
    *rest_x = *rest_y = 0;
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
