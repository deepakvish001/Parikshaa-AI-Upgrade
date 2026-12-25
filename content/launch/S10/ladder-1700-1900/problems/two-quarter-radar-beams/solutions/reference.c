#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y, w;
} Ray;

static int half(const Ray* a) { return a->y < 0 || (a->y == 0 && a->x < 0); }

static int order(const void* p, const void* q) {
    const Ray *a = p, *b = q;
    if (half(a) != half(b)) return half(a) - half(b);
    long long cross = a->x * b->y - a->y * b->x;
    return (cross < 0) - (cross > 0);
}

/* May reorder planes. */
long long best_two_beams(int n, Ray* planes) {
    qsort(planes, n, sizeof(Ray), order);
    int k = 0, r = 0;
    for (int i = 0; i < n; i++) {
        if (k > 0 && order(&planes[k - 1], &planes[i]) == 0) planes[k - 1].w += planes[i].w;
        else planes[k++] = planes[i];
    }
    int* reach = (int*)malloc(2 * k * sizeof(int));
    int* window = (int*)malloc(2 * k * sizeof(int));
    long long* before = (long long*)calloc(3 * k + 1, sizeof(long long));
    long long* weight = (long long*)malloc(2 * k * sizeof(long long));
    for (int i = 0; i < 2 * k; i++) {
        if (r < i) r = i;
        Ray u = planes[i % k];
        while (r + 1 < i + k) {
            Ray v = planes[(r + 1) % k];
            if (u.x * v.y - u.y * v.x < 0 || u.x * v.x + u.y * v.y < 0) break;
            r++;
        }
        reach[i] = r;
    }
    for (int i = 0; i < 3 * k; i++) before[i + 1] = before[i] + planes[i % k].w;
    for (int i = 0; i < 2 * k; i++) weight[i] = before[reach[i] + 1] - before[i];
    int head = 0, tail = 0, pushed = 0, cut = 0;
    long long best = 0;
    for (int i = 0; i < k; i++) {
        int start = reach[i] + 1, end = i + k - 1;
        long long second = 0;
        if (start <= end) {
            if (cut < start) cut = start;
            while (cut <= end && reach[cut] <= end) cut++;
            if (pushed < start) pushed = start;
            for (; pushed < cut; pushed++) {
                while (tail > head && weight[window[tail - 1]] <= weight[pushed]) tail--;
                window[tail++] = pushed;
            }
            while (tail > head && window[head] < start) head++;
            if (tail > head) second = weight[window[head]];
            if (cut <= end && before[end + 1] - before[cut] > second) second = before[end + 1] - before[cut];
        }
        if (weight[i] + second > best) best = weight[i] + second;
    }
    free(reach);
    free(window);
    free(before);
    free(weight);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Ray* planes = (Ray*)malloc(n * sizeof(Ray));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &planes[i].x, &planes[i].y, &planes[i].w);
    printf("%lld\n", best_two_beams(n, planes));
    free(planes);
    return 0;
}
