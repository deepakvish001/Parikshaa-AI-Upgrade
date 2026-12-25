#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the player that player i passes to; p[0] is not used. */
int fewest_swaps(int n, int k, const int* p) {
    char* seen = (char*)calloc(n + 1, 1);
    int* count = (int*)calloc(n + 1, sizeof(int));
    int first = 0;
    for (int start = 1; start <= n; start++) {
        int len = 0;
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = 1;
            len++;
        }
        if (start == 1) first = len;
        else if (len > 0) count[len]++;
    }
    free(seen);
    if (first >= k) {
        free(count);
        return first == k ? 0 : 1;
    }
    int need = k - first;
    int* others = (int*)malloc(n * sizeof(int));
    int total = 0;
    for (int len = n; len >= 1; len--)
        for (int c = 0; c < count[len]; c++) others[total++] = len;
    int least = 0, have = 0;
    while (have < need) have += others[least++];
    int* fewest = (int*)malloc((need + 1) * sizeof(int));
    for (int s = 0; s <= need; s++) fewest[s] = n + 1;
    fewest[0] = 0;
    for (int len = n; len >= 1; len--)
        for (int left = count[len], take = 1; left > 0; take *= 2) {
            int t = take < left ? take : left, w = len * t; /* t equal circles as one bundle */
            left -= t;
            for (int s = need; s >= w; s--)
                if (fewest[s - w] + t < fewest[s]) fewest[s] = fewest[s - w] + t;
        }
    int answer = fewest[need] == least ? least : least + 1;
    free(count);
    free(others);
    free(fewest);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    printf("%d\n", fewest_swaps(n, k, p));
    free(p);
    return 0;
}
