#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int rows_, cols_, best;
static int height_[16];

static void fill(int used) {
    if (used >= best) return;
    int low = rows_, left = 0;
    for (int i = 0; i < cols_; i++) {
        if (height_[i] < low) {
            low = height_[i];
            left = i;
        }
    }
    if (low == rows_) {
        best = used;
        return;
    }
    if (used + 1 >= best) return;
    int widest = 1;
    while (left + widest < cols_ && widest < rows_ - low && height_[left + widest] == low) widest++;
    for (int side = widest; side >= 1; side--) {
        for (int i = left; i < left + side; i++) height_[i] = low + side;
        fill(used + 1);
        for (int i = left; i < left + side; i++) height_[i] = low;
    }
}

/* Return the fewest square posters that cover an n by m wall exactly. */
int fewest_posters(int n, int m) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
