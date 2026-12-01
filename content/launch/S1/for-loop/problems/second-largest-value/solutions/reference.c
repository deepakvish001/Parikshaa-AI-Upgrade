#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    const int LOW = -1000000001;
    int first = LOW;
    int second = LOW;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        if (x > first) {
            second = first;
            first = x;
        } else if (x < first && x > second) {
            second = x;
        }
    }
    if (second == LOW) {
        printf("NONE\n");
    } else {
        printf("%d\n", second);
    }
    return 0;
}
