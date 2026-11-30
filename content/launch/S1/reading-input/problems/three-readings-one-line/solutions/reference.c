#include <stdio.h>

int main(void) {
    int morning, noon, evening;
    if (scanf("%d %d %d", &morning, &noon, &evening) != 3) return 0;   /* %d skips newlines too */
    printf("%d %d %d\n", morning, noon, evening);
    return 0;
}
