#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the k-th letter of the expanded code, or '-'. */
char kth_book(const char* code, long long k) {
    /* a node is a letter or a bracket; next links the parts of one bracket */
    static int first[100005], last[100005], next[100005], open[100005];
    static long long size[100005], repeat[100005];
    static char letter[100005];
    int nodes = 1, top = 0;
    long long number = 0;
    for (const char* c = code; *c; c++) {
        if (*c >= '0' && *c <= '9') {
            number = number * 10 + (*c - '0');
            continue;
        }
        if (*c == '(') {
            repeat[nodes] = number;
            number = 0;
            open[++top] = nodes++;
            continue;
        }
        int child;
        if (*c == ')') {
            child = open[top--];
        } else {
            child = nodes++;
            letter[child] = *c;
            size[child] = 1;
            repeat[child] = 1;
        }
        int parent = open[top];
        if (last[parent])
            next[last[parent]] = child;
        else
            first[parent] = child;
        last[parent] = child;
        size[parent] += repeat[child] * size[child];
    }
    if (k > size[0]) return '-';
    long long left = k - 1;
    int part = first[0];
    while (1) {
        long long length = repeat[part] * size[part];
        if (left >= length) {
            left -= length;
            part = next[part];
        } else if (letter[part]) {
            return letter[part];
        } else {
            left %= size[part];
            part = first[part];
        }
    }
}

int main(void) {
    static char code[100005];
    long long k;
    if (scanf("%100000s %lld", code, &k) != 2) return 0;
    printf("%c\n", kth_book(code, k));
    return 0;
}
