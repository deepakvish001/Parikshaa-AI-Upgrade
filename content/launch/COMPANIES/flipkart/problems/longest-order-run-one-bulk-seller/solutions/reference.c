#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the length of the longest run with at most one heavy seller and writes its start. */
int longest_run(int n, int k, const int* seller, int* start) {
    static int cnt[100001];
    int heavy = 0, left = 0, best = 0;
    for (int r = 0; r < n; r++) {
        if (++cnt[seller[r]] == k + 1) heavy++;
        while (heavy > 1) {
            if (cnt[seller[left]] == k + 1) heavy--;
            cnt[seller[left]]--;
            left++;
        }
        if (r - left + 1 > best) {
            best = r - left + 1;
            *start = left + 1;
        }
    }
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* seller = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &seller[i]);
    int start = 0;
    int len = longest_run(n, k, seller, &start);
    printf("%d %d\n", len, start);
    free(seller);
    return 0;
}
