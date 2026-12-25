#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long p = *(const long long*)a, q = *(const long long*)b;
    return (p > q) - (p < q);
}

/* Rod j joins u[j] and v[j]. Writes work, x1, ..., xn into answer and returns how many numbers, or writes -1. */
int fix_pans(int n, const int* d, const int* u, const int* v, long long* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* degree = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    int* cycle = (int*)malloc(n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    char* used = (char*)calloc(n, 1);
    long long* need = (long long*)calloc(n + 1, sizeof(long long));
    long long* x = answer + 1;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int e = 0; e < 2 * n; e++) {
        int p = e % 2 ? v[e / 2] : u[e / 2];
        next[e] = head[p];
        head[p] = e;
        degree[p]++;
    }
    int top = 0;
    for (int i = 1; i <= n; i++) {
        need[i] = d[i - 1];
        if (degree[i] == 1) stack[top++] = i;
    }
    while (top > 0) {
        int pan = stack[--top];
        for (int e = head[pan]; e >= 0; e = next[e]) {
            int j = e / 2;
            if (used[j]) continue;
            used[j] = 1;
            int other = u[j] + v[j] - pan;
            x[j] = need[pan];
            need[other] -= need[pan];
            degree[pan] = 0;
            if (--degree[other] == 1) stack[top++] = other;
        }
    }
    int pan = 1, size = 0;
    while (degree[pan] < 2) pan++;
    while (pan) {
        int nxt = 0;
        for (int e = head[pan]; e >= 0; e = next[e]) {
            int j = e / 2;
            if (used[j]) continue;
            used[j] = 1;
            cycle[size] = pan;
            order[size++] = j;
            nxt = u[j] + v[j] - pan;
            break;
        }
        pan = nxt;
    }
    long long* base = (long long*)calloc(size, sizeof(long long));
    for (int i = 1; i < size; i++) base[i] = need[cycle[i]] - base[i - 1];
    long long t = 0;
    int possible = 1;
    if (size % 2 == 1) {
        long long twice = need[cycle[0]] - base[size - 1];
        if (twice % 2 != 0) possible = 0;
        else t = twice / 2;
    } else if (base[size - 1] != need[cycle[0]]) {
        possible = 0;
    } else {
        long long* wish = (long long*)malloc(size * sizeof(long long));
        for (int i = 0; i < size; i++) wish[i] = i % 2 == 0 ? -base[i] : base[i];
        qsort(wish, size, sizeof(long long), by_value);
        t = wish[size / 2];
        free(wish);
    }
    int count = 1;
    if (possible) {
        for (int i = 0; i < size; i++) x[order[i]] = i % 2 == 0 ? base[i] + t : base[i] - t;
        long long work = 0;
        for (int j = 0; j < n; j++) work += llabs(x[j]);
        answer[0] = work;
        count = n + 1;
    } else {
        answer[0] = -1;
    }
    free(head);
    free(next);
    free(degree);
    free(stack);
    free(cycle);
    free(order);
    free(used);
    free(need);
    free(base);
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* d = (int*)malloc(n * sizeof(int));
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int j = 0; j < n; j++) scanf("%d %d", &u[j], &v[j]);
    long long* answer = (long long*)malloc((n + 1) * sizeof(long long));
    int count = fix_pans(n, d, u, v, answer);
    for (int i = 0; i < count; i++) printf(i ? " %lld" : "%lld", answer[i]);
    printf("\n");
    return 0;
}
