#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The best total on the straight stretch joy[left..right], both ends included. */
long long line_best(const int* joy, int left, int right) {
    long long three = 0, two = 0, one = 0;
    for (int i = left; i <= right; i++) {
        long long now = three + joy[i] > one ? three + joy[i] : one;
        three = two;
        two = one;
        one = now;
    }
    return one;
}

long long most_joy(int n, const int* joy) {
    long long best = line_best(joy, 2, n - 1);
    long long other = joy[0] + line_best(joy, 3, n - 3);
    if (other > best) best = other;
    if (n > 1) {
        other = joy[1] + line_best(joy, 4, n - 2);
        if (other > best) best = other;
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* joy = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &joy[i]);
    printf("%lld\n", most_joy(n, joy));
    free(joy);
    return 0;
}
