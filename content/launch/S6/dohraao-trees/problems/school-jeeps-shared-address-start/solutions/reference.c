#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int children[100005][26];
static int cnt[100005];
static char word[100005];
static int used = 1;

static void add_code(const char* code) {
    int node = 0;
    for (int i = 0; code[i]; i++) {
        int ch = code[i] - 'a';
        if (!children[node][ch]) children[node][ch] = used++;
        node = children[node][ch];
        cnt[node]++;
    }
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    while (n--) {
        if (scanf("%100000s", word) != 1) return 0;
        add_code(word);
    }
    long long total = 0;
    for (int node = 1; node < used; node++) total += cnt[node] / k;
    printf("%lld\n", total);
    return 0;
}
