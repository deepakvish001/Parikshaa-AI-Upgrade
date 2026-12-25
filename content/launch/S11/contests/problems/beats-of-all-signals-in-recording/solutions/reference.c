#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int gcd_of(int a, int b) {
    while (b) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a < 0 ? -a : a;
}

long long total_beat(const char* s) {
    int n = (int)strlen(s), cap = 2 * n + 2;
    int* step = (int*)calloc((size_t)cap * 26, sizeof(int));
    int* link = (int*)calloc(cap, sizeof(int));
    int* len = (int*)calloc(cap, sizeof(int));
    int* first = (int*)malloc(cap * sizeof(int));
    int* beat = (int*)calloc(cap, sizeof(int));
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(cap * sizeof(int));
    for (int i = 0; i < cap; i++) first[i] = -1;
    link[0] = -1;
    int last = 0, used = 1;
    for (int place = 0; place < n; place++) {
        int c = s[place] - 'a';
        int cur = used++;
        len[cur] = len[last] + 1;
        first[cur] = place;
        int p = last;
        while (p >= 0 && !step[p * 26 + c]) {
            step[p * 26 + c] = cur;
            p = link[p];
        }
        if (p >= 0) {
            int q = step[p * 26 + c];
            if (len[q] == len[p] + 1) {
                link[cur] = q;
            } else {
                int clone = used++;
                memcpy(step + clone * 26, step + q * 26, 26 * sizeof(int));
                link[clone] = link[q];
                len[clone] = len[p] + 1;
                while (p >= 0 && step[p * 26 + c] == q) {
                    step[p * 26 + c] = clone;
                    p = link[p];
                }
                link[q] = clone;
                link[cur] = clone;
            }
        }
        last = cur;
    }
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int v = 1; v < used; v++) {
        nxt[v] = head[len[v]];
        head[len[v]] = v;
    }
    long long total = 0;
    for (int size = n; size > 0; size--) {
        for (int v = head[size]; v >= 0; v = nxt[v]) {
            int up = link[v];
            total += (long long)beat[v] * (len[v] - len[up]);
            if (up) {
                if (first[up] < 0) {
                    first[up] = first[v];
                    beat[up] = beat[v];
                } else {
                    beat[up] = gcd_of(gcd_of(beat[up], beat[v]), first[up] - first[v]);
                }
            }
        }
    }
    free(step); free(link); free(len); free(first); free(beat); free(head); free(nxt);
    return total;
}

int main(void) {
    static char s[100005];
    if (scanf("%100000s", s) != 1) return 0;
    printf("%lld\n", total_beat(s));
    return 0;
}
