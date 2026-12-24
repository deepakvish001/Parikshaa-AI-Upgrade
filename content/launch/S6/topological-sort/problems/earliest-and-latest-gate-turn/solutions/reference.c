#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int bits_on(unsigned long long x) {
    int c = 0;
    while (x) { x &= x - 1; c++; }
    return c;
}
/* rule i is u[i] before v[i]. Fill early[0..n-1] and late[0..n-1]. */
void turn_range(int n, int m, const int* u, const int* v, int* early, int* late) {
    int words = n / 64 + 1;
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    unsigned long long* above = (unsigned long long*)calloc((size_t)(n + 1) * words, 8);
    unsigned long long* below = (unsigned long long*)calloc((size_t)(n + 1) * words, 8);
    int len = 0;
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[u[i]];
        head[u[i]] = i + 1;
        waiting[v[i]]++;
    }
    for (int g = 1; g <= n; g++)
        if (waiting[g] == 0) order[len++] = g;
    for (int i = 0; i < len; i++) {
        int g = order[i];
        for (int e = head[g]; e; e = link[e]) {
            int w = v[e - 1];
            for (int k = 0; k < words; k++) above[(size_t)w * words + k] |= above[(size_t)g * words + k];
            above[(size_t)w * words + g / 64] |= 1ULL << (g % 64);
            if (--waiting[w] == 0) order[len++] = w;
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int g = order[i];
        for (int e = head[g]; e; e = link[e]) {
            int w = v[e - 1];
            for (int k = 0; k < words; k++) below[(size_t)g * words + k] |= below[(size_t)w * words + k];
            below[(size_t)g * words + w / 64] |= 1ULL << (w % 64);
        }
        int before = 0, later = 0;
        for (int k = 0; k < words; k++) {
            before += bits_on(above[(size_t)g * words + k]);
            later += bits_on(below[(size_t)g * words + k]);
        }
        early[g - 1] = before + 1;
        late[g - 1] = n - later;
    }
    free(head); free(link); free(waiting); free(order); free(above); free(below);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int* early = (int*)calloc(n, sizeof(int));
    int* late = (int*)calloc(n, sizeof(int));
    turn_range(n, m, u, v, early, late);
    for (int i = 0; i < n; i++) printf("%d %d\n", early[i], late[i]);
    return 0;
}
