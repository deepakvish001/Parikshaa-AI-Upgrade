#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int children[100005][26];
static char ends[100005];
static char trail[100005];
static int used = 1;

static void add_reversed(const char* word) {
    int node = 0;
    for (int i = (int)strlen(word) - 1; i >= 0; i--) {
        int ch = word[i] - 'a';
        if (!children[node][ch]) children[node][ch] = used++;
        node = children[node][ch];
    }
    ends[node] = 1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    if (n > 1) {
        for (int i = 2; i <= n; i++) if (scanf("%d", &parent[i]) != 1) return 0;
        if (scanf("%100000s", trail + 2) != 1) return 0;
    }
    while (m--) {
        char word[32];
        if (scanf("%20s", word) != 1) return 0;
        add_reversed(word);
    }
    long long total = 0;
    for (int hut = 2; hut <= n; hut++) {
        int node = 0, at = hut;
        while (at > 1 && children[node][trail[at] - 'a']) {
            node = children[node][trail[at] - 'a'];
            total += ends[node];
            at = parent[at];
        }
    }
    printf("%lld\n", total);
    free(parent);
    return 0;
}
