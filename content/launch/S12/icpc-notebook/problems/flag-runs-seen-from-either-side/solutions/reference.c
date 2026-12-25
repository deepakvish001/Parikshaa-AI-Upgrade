#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int step[200005][26], link_of[200005], size_of[200005], states = 1;
static int length_of[50005], back_of[50005], child[50005][26];

static int clone_of(int p, int c, int q) {
    int k = states++;
    memcpy(step[k], step[q], sizeof(step[q]));
    link_of[k] = link_of[q];
    size_of[k] = size_of[p] + 1;
    for (; p >= 0 && step[p][c] == q; p = link_of[p]) step[p][c] = k;
    link_of[q] = k;
    return k;
}

static void add_text(const char* text, int n, int dir) {
    int last = 0;
    for (int i = 0; i < n; i++) {
        int c = text[dir > 0 ? i : n - 1 - i] - 'a', q = step[last][c];
        if (q) {
            last = size_of[q] == size_of[last] + 1 ? q : clone_of(last, c, q);
            continue;
        }
        int fresh = states++;
        size_of[fresh] = size_of[last] + 1;
        int p = last;
        for (; p >= 0 && !step[p][c]; p = link_of[p]) step[p][c] = fresh;
        if (p >= 0) {
            q = step[p][c];
            int target = size_of[q] == size_of[p] + 1 ? q : clone_of(p, c, q);
            link_of[fresh] = target;
        }
        last = fresh;
    }
}

/* Return the number of different sightings. */
long long sightings(int n, char** ropes) {
    link_of[0] = -1;
    length_of[0] = -1;
    int nodes = 2;
    for (int r = 0; r < n; r++) {
        const char* rope = ropes[r];
        int m = strlen(rope), last = 1;
        add_text(rope, m, 1);
        add_text(rope, m, -1);
        for (int i = 0; i < m; i++) {
            int c = rope[i] - 'a';
            while (i - length_of[last] - 1 < 0 || rope[i - length_of[last] - 1] != rope[i]) last = back_of[last];
            if (!child[last][c]) {
                int node = nodes++, suffix = 1;
                if (length_of[last] >= 0) {
                    int p = back_of[last];
                    while (i - length_of[p] - 1 < 0 || rope[i - length_of[p] - 1] != rope[i]) p = back_of[p];
                    suffix = child[p][c];
                }
                length_of[node] = length_of[last] + 2;
                back_of[node] = suffix;
                child[last][c] = node;
            }
            last = child[last][c];
        }
    }
    long long total = nodes - 2;
    for (int v = 1; v < states; v++) total += size_of[v] - size_of[link_of[v]];
    return total / 2;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** ropes = (char**)malloc(n * sizeof(char*));
    static char word[50005];
    for (int i = 0; i < n; i++) {
        scanf("%50001s", word);
        ropes[i] = (char*)malloc(strlen(word) + 1);
        strcpy(ropes[i], word);
    }
    printf("%lld\n", sightings(n, ropes));
    return 0;
}
