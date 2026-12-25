#include <stdio.h>

int full_rounds(int s, int k) {
    return 0; // TODO: your code here
}

int left_steps(int s, int k) {
    return 0; // TODO: your code here
}

int stop_after(int now, int s, int k) {
    return 0; // TODO: your code here
}

int main(void) {
    int k, q, s, now = 0;
    if (scanf("%d %d", &k, &q) != 2) return 0;
    while (q--) {
        if (scanf("%d", &s) != 1) return 0;
        now = stop_after(now, s, k);
        printf("%d %d %d\n", full_rounds(s, k), left_steps(s, k), now);
    }
    return 0;
}
