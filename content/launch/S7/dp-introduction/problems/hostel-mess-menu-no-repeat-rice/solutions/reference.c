#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int menu_plans(int n) {
    long long rice = 1, other = 2;
    for (int day = 2; day <= n; day++) {
        long long next_other = 2 * (rice + other) % 1000000007;
        rice = other;
        other = next_other;
    }
    return (int)((rice + other) % 1000000007);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    printf("%d\n", menu_plans(n));
    return 0;
}
