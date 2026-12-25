#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y ? 1 : 0;
}

static long long same_pairs(long long* keys, int size) {
    qsort(keys, size, sizeof(long long), up);
    long long pairs = 0, run = 0;
    for (int i = 0; i < size; i++) {
        run = (i > 0 && keys[i] == keys[i - 1]) ? run + 1 : 0;
        pairs += run;
    }
    return pairs;
}

/* box i holds boxes[3*i], boxes[3*i+1], boxes[3*i+2] */
long long count_pairs(int n, const int* boxes) {
    const long long B = 100001;
    long long* one = (long long*)malloc(3 * n * sizeof(long long));
    long long* two = (long long*)malloc(3 * n * sizeof(long long));
    long long* three = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        long long a = boxes[3 * i], b = boxes[3 * i + 1], c = boxes[3 * i + 2], t;
        if (a > b) { t = a; a = b; b = t; }
        if (b > c) { t = b; b = c; c = t; }
        if (a > b) { t = a; a = b; b = t; }
        one[3 * i] = a;
        one[3 * i + 1] = b;
        one[3 * i + 2] = c;
        two[3 * i] = a * B + b;
        two[3 * i + 1] = a * B + c;
        two[3 * i + 2] = b * B + c;
        three[i] = (a * B + b) * B + c;
    }
    long long out = same_pairs(one, 3 * n) - 2 * same_pairs(two, 3 * n) + 3 * same_pairs(three, n);
    free(one);
    free(two);
    free(three);
    return out;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* boxes = (int*)malloc(3 * n * sizeof(int));
    for (int i = 0; i < 3 * n; i++) scanf("%d", &boxes[i]);
    printf("%lld\n", count_pairs(n, boxes));
    return 0;
}
