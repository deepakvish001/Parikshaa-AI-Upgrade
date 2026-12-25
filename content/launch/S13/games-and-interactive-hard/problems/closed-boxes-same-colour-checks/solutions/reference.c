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
    int box_of[40], size_of[40]; /* the piles, sizes go down */
    int piles = 0;
    for (int box = 1; box <= n; box++) {
        int size = 1;
        while (piles > 0 && size_of[piles - 1] == size) {
            piles--;
            if (!ask(box_of[piles], box)) {
                size = 0;
                break;
            }
            size *= 2;
        }
        if (size > 0) {
            box_of[piles] = box;
            size_of[piles++] = size;
        }
    }
    return piles == 0 ? 0 : box_of[0];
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
