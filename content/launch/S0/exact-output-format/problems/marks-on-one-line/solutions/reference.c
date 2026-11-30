#include <stdio.h>

int main(void) {
    int hindi, science, maths;
    if (scanf("%d %d %d", &hindi, &science, &maths) != 3) return 0;
    printf("%d %d %d\n", hindi, science, maths);
    return 0;
}
