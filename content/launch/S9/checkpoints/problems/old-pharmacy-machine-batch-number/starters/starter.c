#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int hidden_number, wrong_at, asked, allowed;

/* Is the batch number at most m? At most one answer for a box is false. */
int ask(int m) {
    if (++asked > allowed) {
        printf("Too many questions\n");
        exit(0);
    }
    int answer = hidden_number <= m;
    if (asked == wrong_at) answer = !answer;
    return answer;
}

/* Returns the batch number, using ask(m). */
int find_batch(int n) {
    /* TODO: your code here */
    return 1;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int n;
        if (scanf("%d %d %d", &n, &hidden_number, &wrong_at) != 3) return 0;
        asked = 0;
        int t = 0;
        while ((1LL << t) < n) t++;
        allowed = 2 * t + 1;
        printf("%d\n", find_batch(n));
    }
    return 0;
}
