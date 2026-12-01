#include <stdio.h>

int main(void) {
    int total, people, absent;
    if (scanf("%d %d %d", &total, &people, &absent) != 3) return 0;
    int share = total / absent;   /* divides by the absent members: crashes when absent is 0 */
    printf("%d\n", share);
    return 0;
}
