#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char* hidden;
int limit_, asked_;

int ask(int i, int j) {
    if (++asked_ > limit_) {
        printf("Too many questions\n");
        exit(0);
    }
    return hidden[i - 1] == hidden[j - 1];
}

/* Return a box of the more frequent colour, or 0. Use ask(i, j) at most q times. */
int majority_box(int n, int q) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d %d", &n, &limit_) != 2) return 0;
    hidden = (char*)malloc(n + 1);
    if (scanf("%s", hidden) != 1) return 0;
    printf("%d\n", majority_box(n, limit_));
    free(hidden);
    return 0;
}
