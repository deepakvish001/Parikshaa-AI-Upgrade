#include <stdio.h>

int main(void) {
    int bench1, bench2;
    if (scanf("%d %d", &bench1, &bench2) != 2) return 0;
    int temp = bench1;
    bench1 = bench2;
    bench2 = temp;
    printf("%d %d\n", bench1, bench2);
    return 0;
}
