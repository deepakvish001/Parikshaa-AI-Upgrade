#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL
static void z_values(const char* s, int n, int* z) {
    z[0] = 0;
    for (int i = 1, l = 0, r = 0; i < n; i++) {
        int k = 0;
        if (i < r) k = r - i < z[i - l] ? r - i : z[i - l];
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > r) l = i, r = i + k;
    }
}

long long count_cuts(const char* p, const char* t) {
    int n = strlen(t), m = strlen(p), len = n + m + 1;
    char* joined = (char*)malloc(len + 1);
    int* front = (int*)malloc(len * sizeof(int));
    int* back = (int*)malloc(len * sizeof(int));
    memcpy(joined, p, m);
    joined[m] = '#';
    memcpy(joined + m + 1, t, n);
    z_values(joined, len, front);
    for (int i = 0; i < m; i++) joined[i] = p[m - 1 - i];
    for (int i = 0; i < n; i++) joined[m + 1 + i] = t[n - 1 - i];
    z_values(joined, len, back);
    long long* tree = (long long*)calloc(n + 2, sizeof(long long));
    long long* total = (long long*)calloc(n + 2, sizeof(long long));
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    int* head = (int*)malloc((n + 2) * sizeof(int));
    int* next = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n + 2; i++) head[i] = -1;
    ways[0] = 1;
    for (int b = 1; b <= n; b++) {
        int a = b - 1;
        total[b] = (total[a] + ways[a]) % M;
        int reach = front[m + 1 + a];
        if (reach > 0) {
            for (int i = a + 1; i <= n; i += i & -i) tree[i] += ways[a];
            next[a] = head[a + reach + 1];
            head[a + reach + 1] = a;
        }
        for (int old = head[b]; old >= 0; old = next[old])
            for (int i = old + 1; i <= n; i += i & -i) tree[i] -= ways[old];
        int low = b - back[m + 1 + (n - b)];
        long long found = total[b] - total[low] + M;
        for (int i = low; i > 0; i &= i - 1) found += tree[i];
        ways[b] = found % M;
    }
    long long answer = ways[n];
    free(joined);
    free(front);
    free(back);
    free(tree);
    free(total);
    free(ways);
    free(head);
    free(next);
    return answer;
}

int main(void) {
    static char p[100005], t[100005];
    if (scanf("%100004s %100004s", p, t) != 2) return 0;
    printf("%lld\n", count_cuts(p, t));
    return 0;
}
