#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the box number and writes how many boxes it directly holds. */
int busiest_box(const char* log, int* inside) {
    size_t len = strlen(log);
    int* held = (int*)calloc(len / 2 + 2, sizeof(int));
    int* open = (int*)calloc(len / 2 + 2, sizeof(int));
    int boxes = 0, top = 0;
    for (size_t i = 0; i < len; i++) {
        if (log[i] == '(') {
            if (top > 0) held[open[top - 1]]++;
            open[top++] = ++boxes;
        } else {
            top--;
        }
    }
    int best = 1;
    for (int box = 2; box <= boxes; box++)
        if (held[box] > held[best]) best = box;
    *inside = held[best];
    free(held);
    free(open);
    return best;
}

int main(void) {
    static char log[200005];
    if (scanf("%200004s", log) != 1) return 0;
    int inside;
    int box = busiest_box(log, &inside);
    printf("%d %d\n", box, inside);
    return 0;
}
