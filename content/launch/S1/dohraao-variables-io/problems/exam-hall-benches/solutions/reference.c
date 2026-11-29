#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int benches = (n + 3 - 1) / 3;          /* ceil(n / 3) with whole numbers */
    int rooms = (benches + 20 - 1) / 20;    /* ceil(benches / 20) with whole numbers */
    printf("%d\n%d\n", benches, rooms);
    return 0;
}
