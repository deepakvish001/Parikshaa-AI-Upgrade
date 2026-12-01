#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int low = 1000000001;
    int best = 0;
    for (int i = 0; i < n; i++) {
        int p;
        scanf("%d", &p);
        if (p - low > best) {
            best = p - low;
        }
        if (p < low) {
            low = p;
        }
    }
    printf("%d\n", best);
    return 0;
}
