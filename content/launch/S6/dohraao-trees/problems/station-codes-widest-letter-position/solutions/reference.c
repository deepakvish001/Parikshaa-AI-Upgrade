#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int children[100005][26];
static int per_depth[100005];
static char word[100005];
static int used = 1;

static void add_code(const char* code) {
    int node = 0;
    for (int d = 1; code[d - 1]; d++) {
        int ch = code[d - 1] - 'a';
        if (!children[node][ch]) {
            children[node][ch] = used++;
            per_depth[d]++;
        }
        node = children[node][ch];
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    while (n--) {
        if (scanf("%100000s", word) != 1) return 0;
        add_code(word);
    }
    int best = 1;
    for (int d = 2; d <= 100000; d++) {
        if (per_depth[d] > per_depth[best]) best = d;
    }
    printf("%d %d\n", best, per_depth[best]);
    return 0;
}
