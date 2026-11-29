#include <stdio.h>

/* One row of w '#' characters. */
void print_full_row(int w) {
    for (int i = 0; i < w; i++) putchar('#');
    putchar('\n');
}

/* A wall '#', then w - 2 dots, then a wall '#'. A box 1 wide has only one '#'. */
void print_hollow_row(int w) {
    if (w == 1) {
        printf("#\n");
        return;
    }
    putchar('#');
    for (int i = 0; i < w - 2; i++) putchar('.');
    printf("#\n");
}

void print_box(int w, int h) {
    print_full_row(w);
    for (int row = 2; row < h; row++) {
        print_hollow_row(w);
    }
    if (h >= 2) {
        print_full_row(w);
    }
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
