#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int below(const int* tree, int p) {
    int got = 0;
    for (; p > 0; p &= p - 1) got += tree[p];
    return got;
}

long long doubled_pieces(const char* s) {
    int m = 2 * strlen(s) + 1;
    char* t = (char*)malloc(m);
    int* d = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) t[i] = i % 2 == 0 ? '#' : s[i / 2];
    int left = 0, right = -1;
    for (int i = 0; i < m; i++) {
        int k = 0;
        if (i <= right) k = d[left + right - i] < right - i ? d[left + right - i] : right - i;
        while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
        d[i] = k;
        if (i + k > right) left = i - k, right = i + k;
    }
    int* head = (int*)malloc(2 * m * sizeof(int));
    int* link = (int*)malloc(m * sizeof(int));
    for (int e = 0; e < 2 * m; e++) head[e] = -1;
    for (int i = 0; i < m; i++) {
        link[i] = head[i + d[i]];
        head[i + d[i]] = i;
    }
    int* tree = (int*)calloc(m + 1, sizeof(int));
    for (int p = 1; p <= m; p++) tree[p] = p & -p;
    long long total = 0;
    int gone = 0;
    for (int gap = 2; gap < m - 1; gap += 2) {
        for (; gone < gap; gone++)
            for (int i = head[gone]; i >= 0; i = link[i])
                for (int p = i + 1; p <= m; p += p & -p) tree[p]--;
        int half = d[gap] / 2;
        total += below(tree, gap) - below(tree, gap - half);
    }
    free(t);
    free(d);
    free(head);
    free(link);
    free(tree);
    return total;
}

int main(void) {
    static char s[100005];
    if (scanf("%100004s", s) != 1) return 0;
    printf("%lld\n", doubled_pieces(s));
    return 0;
}
