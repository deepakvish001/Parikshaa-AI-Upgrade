#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int kind[100005], lft[100005], rgt[100005], nodes[100005];
static long long val[100005], mult[100005];
static char ops[100005];
static int size = 0, depth = 0, top = 0;

static void node(int k, long long v, int a, int b) {
    kind[size] = k;
    val[size] = v;
    lft[size] = a;
    rgt[size] = b;
    nodes[depth++] = size++;
}

static void apply(void) {
    int k = ops[--top] == '+' ? 1 : 2;
    int b = nodes[--depth];
    int a = nodes[--depth];
    node(k, k == 1 ? val[a] + val[b] : val[a] * val[b], a, b);
}

/* Writes the largest increase and the position of that number, counted from 1. */
void best_raise(const char* s, long long* best, int* at) {
    long long number = 0;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c >= '0' && c <= '9') {
            number = number * 10 + (c - '0');
            if (s[i + 1] < '0' || s[i + 1] > '9') {
                node(0, number, 0, 0);
                number = 0;
            }
        } else if (c == '(') {
            ops[top++] = c;
        } else if (c == ')') {
            while (ops[top - 1] != '(') apply();
            top--;
        } else {
            while (top > 0 && ops[top - 1] != '(' && (ops[top - 1] == '*' || c == '+')) apply();
            ops[top++] = c;
        }
    }
    while (top > 0) apply();
    mult[size - 1] = 1;
    for (int v = size - 1; v >= 0; v--) {
        int a = lft[v], b = rgt[v];
        if (kind[v] == 1) {
            mult[a] = mult[b] = mult[v];
        } else if (kind[v] == 2) {
            mult[a] = mult[v] * val[b];
            mult[b] = mult[v] * val[a];
        }
    }
    int seen = 0;
    *best = 0;
    *at = 0;
    for (int v = 0; v < size; v++) {
        if (kind[v] != 0) continue;
        seen++;
        if (mult[v] > *best) {
            *best = mult[v];
            *at = seen;
        }
    }
}

int main(void) {
    static char s[100010];
    if (scanf("%100005s", s) != 1) return 0;
    long long best;
    int at;
    best_raise(s, &best, &at);
    printf("%lld %d\n", best, at);
    return 0;
}
