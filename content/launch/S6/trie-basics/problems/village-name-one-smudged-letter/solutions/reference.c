#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nxt[300005][26];
static int through_count[300005];

/* Write into counts[k] the number of names that fit texts[k]. */
void count_smudged(int n, char (*names)[11], int q, char (*texts)[11], int* counts) {
    int used = 1;
    for (int i = 0; i < n; i++) {
        int node = 0;
        for (const char* p = names[i]; *p; p++) {
            int c = *p - 'a';
            if (nxt[node][c] == 0) nxt[node][c] = used++;
            node = nxt[node][c];
            through_count[node]++;
        }
    }
    for (int k = 0; k < q; k++) {
        const char* text = texts[k];
        int total = 0, node = 0, alive = 1;
        for (int i = 0; text[i] && alive; i++) {
            for (int c = 0; c < 26; c++) {
                int child = nxt[node][c];
                if (child == 0 || c == text[i] - 'a') continue;
                for (int j = i + 1; text[j] && child != 0; j++) child = nxt[child][text[j] - 'a'];
                if (child != 0) total += through_count[child];
            }
            node = nxt[node][text[i] - 'a'];
            alive = node != 0;
        }
        if (alive) total += through_count[node];
        counts[k] = total;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char (*names)[11] = malloc(n * sizeof *names);
    char (*texts)[11] = malloc(q * sizeof *texts);
    int* counts = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%10s", names[i]);
    for (int i = 0; i < q; i++) scanf("%10s", texts[i]);
    count_smudged(n, names, q, texts, counts);
    for (int i = 0; i < q; i++) printf("%d\n", counts[i]);
    return 0;
}
