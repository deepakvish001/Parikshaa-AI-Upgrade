#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* first[i], second[i]: the first and second index after i with a strictly shorter plank, or n. */
static void shorter(const long long* h, int n, int* first, int* second) {
    int* one = (int*)malloc(sizeof(int) * n);
    int* two = (int*)malloc(sizeof(int) * n);
    int* moved = (int*)malloc(sizeof(int) * n);
    int a = 0, b = 0;
    for (int i = 0; i < n; i++) first[i] = second[i] = n;
    for (int i = 0; i < n; i++) {
        while (b > 0 && h[two[b - 1]] > h[i]) second[two[--b]] = i;
        int m = 0;
        while (a > 0 && h[one[a - 1]] > h[i]) {
            int j = one[--a];
            first[j] = i;
            moved[m++] = j;
        }
        while (m > 0) two[b++] = moved[--m];
        one[a++] = i;
    }
    free(one);
    free(two);
    free(moved);
}

/* height[i] is the height of plank i. Returns the largest area. */
long long biggest_poster(const long long* height, int n, long long spare) {
    long long* back = (long long*)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) back[i] = height[n - 1 - i];
    int* right1 = (int*)malloc(sizeof(int) * n);
    int* right2 = (int*)malloc(sizeof(int) * n);
    int* back1 = (int*)malloc(sizeof(int) * n);
    int* back2 = (int*)malloc(sizeof(int) * n);
    shorter(height, n, right1, right2);
    shorter(back, n, back1, back2);
    long long best = 0;
    int last = -1, before = -1;
    for (int i = 0; i < n; i++) {
        if (height[i] < spare) {
            before = last;
            last = i;
        }
        if (spare * (i - before) > best) best = spare * (i - before);
    }
    for (int i = 0; i < n; i++) {
        int left1 = n - 1 - back1[n - 1 - i], left2 = n - 1 - back2[n - 1 - i];
        if (left1 < -1) left1 = -1;
        if (left2 < -1) left2 = -1;
        int width = right1[i] - left1 - 1;
        if (height[i] <= spare) {
            int a = right2[i] - left1 - 1, b = right1[i] - left2 - 1;
            width = a > b ? a : b;
        }
        if (height[i] * width > best) best = height[i] * width;
    }
    free(back);
    free(right1);
    free(right2);
    free(back1);
    free(back2);
    return best;
}

int main(void) {
    int n;
    long long spare;
    if (scanf("%d %lld", &n, &spare) != 2) return 0;
    long long* height = (long long*)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &height[i]);
    printf("%lld\n", biggest_poster(height, n, spare));
    free(height);
    return 0;
}
