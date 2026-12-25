#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 1000000007LL

static long long len[62][6];
static long long blocks[62][6][20][20];

/* gates[k][i][j] is 1 for a path i+1 -> j+1 of kind k. Writes one count per query into out. */
void bell_walks(int m, int s, char words[][8], long long gates[][20][20], int q, const long long* lengths,
                const int* ends, long long* out) {
    for (int c = 0; c < s; c++) {
        len[0][c] = 1;
        memcpy(blocks[0][c], gates[c], sizeof(blocks[0][c]));
    }
    int top = 0;
    while (len[top][0] < 1000000000000000000LL) {
        for (int c = 0; c < s; c++) {
            long long product[20][20], next[20][20];
            long long total = 0;
            for (int t = 0; words[c][t]; t++) {
                int x = words[c][t] - 'A';
                total += len[top][x];
                if (total > 2000000000000000000LL) total = 2000000000000000000LL;
                if (t == 0) {
                    memcpy(product, blocks[top][x], sizeof(product));
                    continue;
                }
                memset(next, 0, sizeof(next));
                for (int i = 0; i < m; i++)
                    for (int k = 0; k < m; k++)
                        for (int j = 0; j < m; j++)
                            next[i][j] = (next[i][j] + product[i][k] * blocks[top][x][k][j]) % P;
                memcpy(product, next, sizeof(product));
            }
            len[top + 1][c] = total;
            memcpy(blocks[top + 1][c], product, sizeof(product));
        }
        top++;
    }
    for (int a = 0; a < q; a++) {
        long long rem = lengths[a];
        long long walks[20] = {0}, next[20];
        walks[0] = 1;
        int c = 0;
        for (int d = top - 1; d >= 0; d--) {
            for (int t = 0; words[c][t]; t++) {
                int x = words[c][t] - 'A';
                if (len[d][x] <= rem) {
                    rem -= len[d][x];
                    memset(next, 0, sizeof(next));
                    for (int i = 0; i < m; i++)
                        for (int j = 0; j < m; j++) next[j] = (next[j] + walks[i] * blocks[d][x][i][j]) % P;
                    memcpy(walks, next, sizeof(walks));
                } else {
                    c = x;
                    break;
                }
            }
        }
        out[a] = walks[ends[a] - 1];
    }
}

int main(void) {
    static char words[6][8];
    static long long gates[6][20][20];
    static long long lengths[100], out[100];
    static int ends[100];
    int m, s, q;
    if (scanf("%d %d %d", &m, &s, &q) != 3) return 0;
    for (int k = 0; k < s; k++) scanf("%7s", words[k]);
    for (int k = 0; k < s; k++)
        for (int i = 0; i < m; i++) {
            char row[24];
            scanf("%23s", row);
            for (int j = 0; j < m; j++) gates[k][i][j] = row[j] - '0';
        }
    for (int i = 0; i < q; i++) scanf("%lld %d", &lengths[i], &ends[i]);
    bell_walks(m, s, words, gates, q, lengths, ends, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
