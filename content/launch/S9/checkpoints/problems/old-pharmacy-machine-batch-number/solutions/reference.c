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
    int low = 1, high = n, lied = 0;
    while (low < high) {
        int mid = low + (high - low) / 2;
        int first = ask(mid);
        if (!lied && ask(mid) != first) {
            first = ask(mid);
            lied = 1;
        }
        if (first) high = mid;
        else low = mid + 1;
    }
    return low;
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
