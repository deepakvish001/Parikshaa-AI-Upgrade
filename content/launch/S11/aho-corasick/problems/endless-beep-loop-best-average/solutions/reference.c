#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void best_average(int k, int m, char words[][505], const int* score, long long* p_out, long long* q_out) {
    static int go[505][6], fail[505], order[505];
    static long long gain[505], rows[505][505];
    int size = 1;
    for (int i = 0; i < m; i++) {
        int u = 0;
        for (const char* s = words[i]; *s; s++) {
            int c = *s - 'a';
            if (!go[u][c]) go[u][c] = size++;
            u = go[u][c];
        }
        gain[u] += score[i];
    }
    int tail = 1;
    for (int at = 0; at < tail; at++) {
        int u = order[at];
        if (u) gain[u] += gain[fail[u]];
        for (int c = 0; c < k; c++) {
            int v = go[u][c];
            if (v) {
                fail[v] = u ? go[fail[u]][c] : 0;
                order[tail++] = v;
            } else if (u) {
                go[u][c] = go[fail[u]][c];
            }
        }
    }
    const long long LOW = -1000000000000000000LL;
    for (int length = 1; length <= size; length++) {
        for (int v = 0; v < size; v++) rows[length][v] = LOW;
        for (int u = 0; u < size; u++) {
            if (rows[length - 1][u] == LOW) continue;
            for (int c = 0; c < k; c++) {
                int v = go[u][c];
                long long total = rows[length - 1][u] + gain[v];
                if (total > rows[length][v]) rows[length][v] = total;
            }
        }
    }
    long long p = 0, q = 0;
    for (int v = 0; v < size; v++) {
        long long last = rows[size][v];
        if (last == LOW) continue;
        long long a = 0, b = 0;
        for (int i = 0; i < size; i++) {
            if (rows[i][v] == LOW) continue;
            long long top = last - rows[i][v], bottom = size - i;
            if (!b || top * b < a * bottom) {
                a = top;
                b = bottom;
            }
        }
        if (!q || a * q > p * b) {
            p = a;
            q = b;
        }
    }
    long long x = llabs(p), y = q;
    while (x) {
        long long t = y % x;
        y = x;
        x = t;
    }
    *p_out = p / y;
    *q_out = q / y;
}

static char words[500][505];
static int score[500];

int main(void) {
    int k, m;
    if (scanf("%d %d", &k, &m) != 2) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%504s %d", words[i], &score[i]) != 2) return 0;
    long long p, q;
    best_average(k, m, words, score, &p, &q);
    printf("%lld %lld\n", p, q);
    return 0;
}
