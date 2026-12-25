#include <stdio.h>
#include <stdlib.h>
#include <time.h>

/* queries holds l1, r1, l2, r2 for each query; write one number per query into answers. */
void compare_stretches(int n, const int* colour, int q, const int* queries, int* answers) {
    static unsigned long long mark[100001];
    static int last[100001];
    unsigned long long state = (unsigned long long)time(NULL) ^ (unsigned long long)clock() ^ 0x9e3779b97f4a7c15ULL;
    for (int c = 0; c <= 100000; c++) {
        state ^= state << 13;
        state ^= state >> 7;
        state ^= state << 17;
        mark[c] = state * 2685821657736338717ULL;
    }
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* link = (int*)malloc(2 * q * sizeof(int));
    int* left = (int*)malloc(2 * q * sizeof(int));
    unsigned long long* code = (unsigned long long*)calloc(n + 1, sizeof(unsigned long long));
    int* many = (int*)calloc(n + 1, sizeof(int));
    unsigned long long* gotCode = (unsigned long long*)malloc(2 * q * sizeof(unsigned long long));
    int* gotMany = (int*)malloc(2 * q * sizeof(int));
    for (int r = 0; r <= n; r++) head[r] = -1;
    for (int slot = 0; slot < 2 * q; slot++) {
        int at = 4 * (slot / 2) + 2 * (slot % 2);
        int r = queries[at + 1];
        left[slot] = queries[at];
        link[slot] = head[r];
        head[r] = slot;
    }
    for (int r = 1; r <= n; r++) {
        int c = colour[r - 1];
        if (last[c])
            for (int i = last[c]; i <= n; i += i & -i) code[i] ^= mark[c], many[i]--;
        for (int i = r; i <= n; i += i & -i) code[i] ^= mark[c], many[i]++;
        last[c] = r;
        for (int slot = head[r]; slot >= 0; slot = link[slot]) {
            unsigned long long value = 0;
            int total = 0;
            for (int i = r; i > 0; i &= i - 1) value ^= code[i], total += many[i];
            for (int i = left[slot] - 1; i > 0; i &= i - 1) value ^= code[i], total -= many[i];
            gotCode[slot] = value;
            gotMany[slot] = total;
        }
    }
    for (int k = 0; k < q; k++)
        answers[k] = gotCode[2 * k] == gotCode[2 * k + 1] && gotMany[2 * k] == gotMany[2 * k + 1] ? gotMany[2 * k] : -1;
    free(head);
    free(link);
    free(left);
    free(code);
    free(many);
    free(gotCode);
    free(gotMany);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* colour = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &colour[i]);
    int* queries = (int*)malloc(4 * q * sizeof(int));
    for (int i = 0; i < 4 * q; i++) scanf("%d", &queries[i]);
    int* answers = (int*)malloc(q * sizeof(int));
    compare_stretches(n, colour, q, queries, answers);
    for (int k = 0; k < q; k++) printf("%d\n", answers[k]);
    return 0;
}
