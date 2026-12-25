#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of different non-zero totals. */
int count_amounts(int n, const int* c) {
    static char can[10001];
    can[0] = 1;
    int top = 0;
    for (int i = 0; i < n; i++) {
        for (int s = top; s >= 0; s--) {
            if (can[s]) can[s + c[i]] = 1;
        }
        top += c[i];
    }
    int found = 0;
    for (int s = 1; s <= top; s++) found += can[s];
    return found;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int c[100];
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%d\n", count_amounts(n, c));
    return 0;
}
