#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LOW (-4000000000000000000LL)

/* the walk from gate i to gate j is late at time t when need[i] + t < value[j] */
static int late(long long t, const long long* value, const long long* need, int from, int to, int step, int* window) {
    int head = 0, tail = 0;
    for (int i = from; i != to; i += step) {
        while (tail > head && value[window[tail - 1]] <= value[i]) tail--;
        window[tail++] = i;
        if ((long long)(i - window[head]) * step > t) head++;
        if (value[window[head]] > need[i] + t) return 1;
    }
    return 0;
}

/* c[i] is the number of pawns in tray i + 1. Returns the number of seconds. */
long long seconds_to_rest(int n, long long s, const int* c) {
    long long* left = (long long*)malloc(n * sizeof(long long));
    long long* right = (long long*)malloc(n * sizeof(long long));
    long long* need_left = (long long*)malloc(n * sizeof(long long));
    long long* need_right = (long long*)malloc(n * sizeof(long long));
    int* window = (int*)malloc((n + 1) * sizeof(int));
    long long all = 0, room = 0, have = 0, far = 0, top = LOW;
    for (int i = 0; i < n; i++) all += c[i];
    for (int i = 0; i < n; i++) {
        long long goal = room < all - have ? room : all - have;
        left[i] = room - i;
        right[i] = i - have;
        need_left[i] = left[i] - goal;
        need_right[i] = right[i] - goal;
        room += s - c[i];
        have += c[i];
    }
    for (int i = 1; i < n; i++) {
        if (left[i] > top) top = left[i];
        if (top - need_left[i] > far) far = top - need_left[i];
    }
    top = LOW;
    for (int i = n - 1; i > 0; i--) {
        if (right[i] > top) top = right[i];
        if (top - need_right[i] > far) far = top - need_right[i];
    }
    if (far < n) {
        long long low = 0;
        while (low < far) {
            long long mid = (low + far) / 2;
            if (late(mid, left, need_left, 1, n, 1, window) || late(mid, right, need_right, n - 1, 0, -1, window)) low = mid + 1;
            else far = mid;
        }
    }
    free(left);
    free(right);
    free(need_left);
    free(need_right);
    free(window);
    return far;
}

int main(void) {
    int n;
    long long s;
    if (scanf("%d %lld", &n, &s) != 2) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", seconds_to_rest(n, s, c));
    free(c);
    return 0;
}
