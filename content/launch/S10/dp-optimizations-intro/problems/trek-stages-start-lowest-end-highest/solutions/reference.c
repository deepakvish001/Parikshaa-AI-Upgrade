#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h[i] is the height of point i. Returns the number of good cuts modulo 1000000007. */
int count_plans(int n, const int* h) {
    const int MOD = 1000000007;
    int* ways = (int*)calloc(n + 1, sizeof(int));
    int* starts = (int*)calloc(n, sizeof(int));
    int* sums = (int*)calloc(n + 1, sizeof(int));
    int* higher = (int*)calloc(n, sizeof(int));
    int size = 0, tall = 0;
    ways[0] = 1;
    for (int i = 0; i < n; i++) {
        while (size > 0 && h[starts[size - 1]] > h[i]) size--;
        starts[size++] = i;
        sums[size] = (sums[size - 1] + ways[i]) % MOD;
        while (tall > 0 && h[higher[tall - 1]] <= h[i]) tall--;
        int wall = tall == 0 ? -1 : higher[tall - 1];
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (starts[mid] > wall) high = mid;
            else low = mid + 1;
        }
        ways[i + 1] = (sums[size] - sums[low] + MOD) % MOD;
        higher[tall++] = i;
    }
    int answer = ways[n];
    free(ways);
    free(starts);
    free(sums);
    free(higher);
    return answer;
}

int main(void) {
    int n;
    static int h[100005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\n", count_plans(n, h));
    return 0;
}
