#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static unsigned long long big[20000];
static int used_limbs;

static void multiply(unsigned long long factor) {
    unsigned long long carry = 0;
    for (int i = 0; i < used_limbs; i++) {
        unsigned long long cur = big[i] * factor + carry;
        big[i] = cur % 1000000000ULL;
        carry = cur / 1000000000ULL;
    }
    while (carry) {
        big[used_limbs++] = carry % 1000000000ULL;
        carry /= 1000000000ULL;
    }
}

/* parent[i] is the point before point i, for i = 2..n. Write the number as decimal text into text. */
void smallest_crowd(int n, const int* parent, char* text) {
    int* ways = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next_kid = (int*)calloc(n + 1, sizeof(int));
    int* least = (int*)calloc(n + 1, sizeof(int));
    int* used = (int*)calloc(n + 1, sizeof(int));
    int* best = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(2 * n + 2, sizeof(int));
    for (int v = 2; v <= n; v++) {
        ways[parent[v]]++;
        next_kid[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    for (int p = 2; p <= n; p++)
        if (!least[p])
            for (int m = p; m <= n; m += p)
                if (!least[m]) least[m] = p;
    int size = 0;
    todo[size++] = 1;
    while (size > 0) {
        int item = todo[--size];
        int leaving = item < 0;
        int v = abs(item);
        for (int c = ways[v]; c > 1; c /= least[c]) {
            int p = least[c];
            used[p] += leaving ? -1 : 1;
            if (used[p] > best[p]) best[p] = used[p];
        }
        if (!leaving) {
            todo[size++] = -v;
            for (int k = head[v]; k; k = next_kid[k]) todo[size++] = k;
        }
    }
    big[0] = 1;
    used_limbs = 1;
    unsigned long long chunk = 1;
    for (int p = 2; p <= n; p++)
        for (int i = 0; i < best[p]; i++) {
            if (chunk * p > 1000000000ULL) {
                multiply(chunk);
                chunk = 1;
            }
            chunk *= p;
        }
    multiply(chunk);
    int at = sprintf(text, "%llu", big[used_limbs - 1]);
    for (int j = used_limbs - 2; j >= 0; j--) at += sprintf(text + at, "%09llu", big[j]);
    free(ways);
    free(head);
    free(next_kid);
    free(least);
    free(used);
    free(best);
    free(todo);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    static char text[200000];
    smallest_crowd(n, parent, text);
    puts(text);
    free(parent);
    return 0;
}
