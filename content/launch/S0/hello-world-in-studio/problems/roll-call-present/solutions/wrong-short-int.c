#include <stdio.h>

int main(void) {
    short r;   /* "roll numbers are small", but a short only holds up to 32767 */
    if (scanf("%hd", &r) != 1) return 0;
    printf("Roll %d: Present\n", r);
    return 0;
}
