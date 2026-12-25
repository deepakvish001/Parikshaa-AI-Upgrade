#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* paths u[i] -> v[i]; s: start bed of each day; questions (l[j], r[j]). Write q characters and '\0' into answer. */
void relay_winners(int n, int m, int d, int q, const int* u, const int* v, const int* s,
                   const int* l, const int* r, char* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    int* code = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        next[i] = head[u[i]];
        head[u[i]] = i;
    }
    for (int bed = n; bed >= 1; bed--) {
        int both = 3;
        for (int e = head[bed]; e >= 0; e = next[e]) both &= code[v[e]];
        code[bed] = head[bed] < 0 ? 2 : 3 ^ both;
    }
    int* day = (int*)malloc(d * sizeof(int));
    int* flips = (int*)calloc(d + 1, sizeof(int));
    int* stop = (int*)malloc((d + 1) * sizeof(int));
    for (int i = 0; i < d; i++) {
        day[i] = code[s[i]];
        flips[i + 1] = flips[i] + (day[i] == 1);
    }
    stop[d] = d;
    for (int i = d - 1; i >= 0; i--) stop[i] = (day[i] == 0 || day[i] == 3) ? i : stop[i + 1];
    for (int j = 0; j < q; j++) {
        int first = l[j] - 1, p = stop[first], value = 0;
        if (p < r[j]) value = day[p] & 1;
        else p = r[j];
        answer[j] = (value + flips[p] - flips[first]) % 2 ? '1' : '0';
    }
    answer[q] = '\0';
    free(head);
    free(next);
    free(code);
    free(day);
    free(flips);
    free(stop);
}

int main(void) {
    int n, m, d, q;
    if (scanf("%d %d %d %d", &n, &m, &d, &q) != 4) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* s = (int*)malloc(d * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    char* answer = (char*)malloc(q + 1);
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < d; i++) scanf("%d", &s[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &r[i]);
    relay_winners(n, m, d, q, u, v, s, l, r, answer);
    printf("%s\n", answer);
    free(u);
    free(v);
    free(s);
    free(l);
    free(r);
    free(answer);
    return 0;
}
