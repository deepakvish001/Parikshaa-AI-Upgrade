#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[6000], nxt[12000], to[12000], colour[3000], trail[3000];

static int fix(int start) {
    if (colour[start >> 1] >= 0) return colour[start >> 1] == (start & 1);
    colour[start >> 1] = start & 1;
    trail[0] = start;
    int size = 1;
    for (int i = 0; i < size; i++) {
        for (int e = head[trail[i]]; e >= 0; e = nxt[e]) {
            int b = to[e];
            if (colour[b >> 1] < 0) {
                colour[b >> 1] = b & 1;
                trail[size++] = b;
            } else if (colour[b >> 1] != (b & 1)) {
                for (int k = 0; k < size; k++) colour[trail[k] >> 1] = -1;
                return 0;
            }
        }
    }
    return 1;
}

/* Rule i is (u[i], v[i]). Writes q characters, or NO, into out as a string. */
void grant_requests(int n, int m, const int* u, const int* v, int q, const int* requests, char* out) {
    memset(head, -1, sizeof(head));
    memset(colour, -1, sizeof(colour));
    int used = 0;
    for (int i = 0; i < m; i++) {
        int a = 2 * (abs(u[i]) - 1) + (u[i] < 0), b = 2 * (abs(v[i]) - 1) + (v[i] < 0);
        to[used] = b; nxt[used] = head[a ^ 1]; head[a ^ 1] = used++;
        to[used] = a; nxt[used] = head[b ^ 1]; head[b ^ 1] = used++;
    }
    for (int i = 0; i < q; i++) {
        int w = requests[i];
        int lit = 2 * (abs(w) - 1) + (w < 0);
        int granted = fix(lit);
        out[i] = granted ? '1' : '0';
        if (!granted && !fix(lit ^ 1)) { strcpy(out, "NO"); return; }
    }
    out[q] = 0;
    for (int i = 0; i < n; i++)
        if (colour[i] < 0 && !fix(2 * i) && !fix(2 * i + 1)) { strcpy(out, "NO"); return; }
}

int main(void) {
    static int u[6000], v[6000], w[6000];
    static char out[6005];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < q; i++) scanf("%d", &w[i]);
    grant_requests(n, m, u, v, q, w, out);
    puts(out);
    return 0;
}
