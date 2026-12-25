#include <stdio.h>
#include <stdlib.h>
#include <time.h>

/* ends holds u, v of each belt. stopped holds k and then k belts for each day. */
void count_groups(int n, int m, const int* ends, int q, const int* stopped, int* answers) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* link = (int*)malloc(2 * m * sizeof(int));
    int* to = (int*)malloc(2 * m * sizeof(int));
    for (int u = 0; u <= n; u++) head[u] = -1;
    for (int i = 0; i < m; i++) {
        int u = ends[2 * i], v = ends[2 * i + 1];
        to[2 * i] = v;
        link[2 * i] = head[u];
        head[u] = 2 * i;
        to[2 * i + 1] = u;
        link[2 * i + 1] = head[v];
        head[v] = 2 * i + 1;
    }
    int* above = (int*)malloc((n + 1) * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    char* seen = (char*)calloc(n + 1, 1);
    char* inTree = (char*)calloc(m, 1);
    order[0] = 1;
    seen[1] = 1;
    int have = 1;
    for (int at = 0; at < have; at++) {
        for (int e = head[order[at]]; e >= 0; e = link[e]) {
            int v = to[e];
            if (seen[v]) continue;
            seen[v] = 1;
            above[v] = e / 2;
            inTree[e / 2] = 1;
            order[have++] = v;
        }
    }
    unsigned long long state = (unsigned long long)time(NULL) ^ (unsigned long long)clock() ^ 0x9e3779b97f4a7c15ULL;
    unsigned long long* label = (unsigned long long*)calloc(m, sizeof(unsigned long long));
    unsigned long long* here = (unsigned long long*)calloc(n + 1, sizeof(unsigned long long));
    for (int i = 0; i < m; i++) {
        if (inTree[i]) continue;
        state ^= state << 13;
        state ^= state >> 7;
        state ^= state << 17;
        label[i] = state * 2685821657736338717ULL;
        here[ends[2 * i]] ^= label[i];
        here[ends[2 * i + 1]] ^= label[i];
    }
    for (int at = have - 1; at > 0; at--) {
        int u = order[at], i = above[u];
        label[i] = here[u];
        here[ends[2 * i] + ends[2 * i + 1] - u] ^= here[u];
    }
    unsigned long long basis[64];
    int pos = 0;
    for (int d = 0; d < q; d++) {
        int k = stopped[pos++], rank = 0;
        for (int j = 0; j < k; j++) {
            unsigned long long value = label[stopped[pos++] - 1];
            for (int b = 0; b < rank; b++)
                if ((value ^ basis[b]) < value) value ^= basis[b];
            if (value) basis[rank++] = value;
        }
        answers[d] = 1 + k - rank;
    }
    free(head);
    free(link);
    free(to);
    free(above);
    free(order);
    free(seen);
    free(inTree);
    free(label);
    free(here);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* ends = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i < 2 * m; i++) scanf("%d", &ends[i]);
    int* stopped = (int*)malloc(51 * q * sizeof(int));
    int pos = 0;
    for (int d = 0; d < q; d++) {
        int k;
        scanf("%d", &k);
        stopped[pos++] = k;
        for (int j = 0; j < k; j++) scanf("%d", &stopped[pos++]);
    }
    int* answers = (int*)malloc(q * sizeof(int));
    count_groups(n, m, ends, q, stopped, answers);
    for (int d = 0; d < q; d++) printf("%d\n", answers[d]);
    return 0;
}
