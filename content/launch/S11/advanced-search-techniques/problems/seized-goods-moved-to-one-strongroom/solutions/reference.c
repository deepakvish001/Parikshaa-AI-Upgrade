#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long *boxes, *moment;
static const int* pos;
static long long cost(int l, int r, int k) {
    int m = k < l - 1 ? l - 1 : k;
    if (m > r) m = r;
    long long left = pos[k] * (boxes[m + 1] - boxes[l]) - (moment[m + 1] - moment[l]);
    long long right = moment[r + 1] - moment[m + 1] - pos[k] * (boxes[r + 1] - boxes[m + 1]);
    return left + right;
}

/* Writes the start (from 1) into start and returns the length. */
int longest_run(int n, long long B, const int* x, const int* w, const int* f, int* start) {
    pos = x;
    boxes = (long long*)calloc(n + 1, sizeof(long long));
    moment = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        boxes[i + 1] = boxes[i] + w[i];
        moment[i + 1] = moment[i] + (long long)w[i] * x[i];
    }
    int* before = (int*)malloc(n * sizeof(int));
    int* after = (int*)malloc(n * sizeof(int));
    for (int i = 0, last = -1; i < n; i++) {
        if (f[i]) last = i;
        before[i] = last;
    }
    for (int i = n - 1, last = -1; i >= 0; i--) {
        if (f[i]) last = i;
        after[i] = last;
    }
    int best = 0, l = 0;
    for (int r = 0; r < n; r++) {
        while (l <= r) {
            long long half = (boxes[l] + boxes[r + 1] + 1) / 2;
            int a = l + 1, b = r + 1;
            while (a < b) {
                int c = (a + b) / 2;
                if (boxes[c] < half) a = c + 1;
                else b = c;
            }
            int left_room = before[a - 1], right_room = after[a - 1];
            if (left_room >= 0 && cost(l, r, left_room) <= B) break;
            if (right_room >= 0 && cost(l, r, right_room) <= B) break;
            l++;
        }
        if (r - l + 1 > best) {
            best = r - l + 1;
            *start = l + 1;
        }
    }
    free(boxes);
    free(moment);
    free(before);
    free(after);
    return best;
}

int main(void) {
    int n;
    long long B;
    if (scanf("%d %lld", &n, &B) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    int* f = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < n; i++) scanf("%d", &f[i]);
    int start = 0;
    int length = longest_run(n, B, x, w, f, &start);
    printf("%d %d\n", length, start);
    return 0;
}
