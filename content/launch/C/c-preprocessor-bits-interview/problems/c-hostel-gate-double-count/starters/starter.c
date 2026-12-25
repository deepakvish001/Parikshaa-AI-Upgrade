#include <stdio.h>

// TODO: write gate(x); keep whatever must live between calls
void gate(int x) {
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int x;
        if (scanf("%d", &x) != 1) break;
        gate(x);
    }
    return 0;
}
