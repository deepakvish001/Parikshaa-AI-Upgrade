#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return (p > q) - (p < q);
}

/* w is the list of n labels. Writes the smallest risk for m = 1..n into answer. */
void tray_costs(int n, char** w, long long* answer) {
    int most = 1;
    for (int i = 0; i < n; i++) most += strlen(w[i]);
    int* first = (int*)calloc(most, sizeof(int));
    int* next = (int*)calloc(most, sizeof(int));
    int* ends = (int*)calloc(most, sizeof(int));
    int* length = (int*)calloc(most, sizeof(int));
    char* letter = (char*)calloc(most, 1);
    int size = 1;
    for (int i = 0; i < n; i++) {
        int node = 0;
        for (const char* s = w[i]; *s; s++) {
            int c = first[node];
            while (c && letter[c] != *s) c = next[c];
            if (!c) {
                c = size++;
                letter[c] = *s;
                next[c] = first[node];
                first[node] = c;
            }
            node = c;
        }
        ends[node]++;
    }
    long long** cost = (long long**)calloc(size, sizeof(long long*));
    for (int node = size - 1; node >= 0; node--) {
        int total = ends[node];
        for (int c = first[node]; c; c = next[c]) total += length[c];
        long long* merged = (long long*)calloc(total, sizeof(long long));
        int at = ends[node];
        for (int c = first[node]; c; c = next[c]) {
            memcpy(merged + at, cost[c], length[c] * sizeof(long long));
            at += length[c];
            free(cost[c]);
        }
        qsort(merged, total, sizeof(long long), by_value);
        if (node)
            for (int i = 0; i < total; i++) merged[i] += i;
        cost[node] = merged;
        length[node] = total;
    }
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        sum += cost[0][i];
        answer[i] = sum;
    }
    free(cost[0]);
    free(cost);
    free(first);
    free(next);
    free(ends);
    free(length);
    free(letter);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** w = (char**)malloc(n * sizeof(char*));
    static char buffer[200005];
    for (int i = 0; i < n; i++) {
        if (scanf("%200000s", buffer) != 1) return 0;
        w[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(w[i], buffer);
    }
    long long* answer = (long long*)malloc(n * sizeof(long long));
    tray_costs(n, w, answer);
    for (int i = 0; i < n; i++) printf("%lld ", answer[i]);
    printf("\n");
    return 0;
}
