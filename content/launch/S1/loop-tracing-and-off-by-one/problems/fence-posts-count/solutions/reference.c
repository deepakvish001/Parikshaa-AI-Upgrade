#include <stdio.h>

int main(void) {
    int L, g;
    if (scanf("%d %d", &L, &g) != 2) return 0;
    int posts = 0;
    for (int pos = 0; pos <= L; pos += g) {  /* positions 0, g, 2g, ..., L */
        posts++;
    }
    printf("%d\n", posts);
    return 0;
}
