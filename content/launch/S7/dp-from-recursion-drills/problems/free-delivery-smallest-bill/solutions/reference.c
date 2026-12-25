#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int smallest_bill(int n, int t, const int* price) {
    static char can[50005];
    int top = 0;
    for (int i = 0; i < n; i++) top += price[i];
    can[0] = 1;
    for (int i = 0; i < n; i++)
        for (int s = top; s >= price[i]; s--)
            if (can[s - price[i]]) can[s] = 1;
    for (int s = t; s <= top; s++)
        if (can[s]) return s;
    return -1;
}

int main(void) {
    int n, t, price[105];
    if (scanf("%d %d", &n, &t) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &price[i]);
    printf("%d\n", smallest_bill(n, t, price));
    return 0;
}
