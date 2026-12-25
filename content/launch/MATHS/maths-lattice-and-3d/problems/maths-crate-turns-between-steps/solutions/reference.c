#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void turn(const int* v, char ch, int* out) {
    int x = v[0], y = v[1], z = v[2];
    if (ch == 'X') { out[0] = x; out[1] = -z; out[2] = y; }
    else if (ch == 'x') { out[0] = x; out[1] = z; out[2] = -y; }
    else if (ch == 'Y') { out[0] = z; out[1] = y; out[2] = -x; }
    else if (ch == 'y') { out[0] = -z; out[1] = y; out[2] = x; }
    else if (ch == 'Z') { out[0] = -y; out[1] = x; out[2] = z; }
    else { out[0] = y; out[1] = -x; out[2] = z; }
}

/* queries holds {l, r, x, y, z} per query. Write 3 numbers per query into answer. */
void final_spots(int n, const char* plan, int q, const int* queries, int* answer) {
    int* prefix = (int*)calloc(9 * (n + 1), sizeof(int));
    prefix[0] = prefix[4] = prefix[8] = 1;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < 3; j++) turn(prefix + 9 * i + 3 * j, plan[i], prefix + 9 * (i + 1) + 3 * j);
    for (int m = 0; m < q; m++) {
        const int* ask = queries + 5 * m;
        const int* before = prefix + 9 * (ask[0] - 1);
        const int* after = prefix + 9 * ask[1];
        int u[3];
        for (int j = 0; j < 3; j++)
            u[j] = before[3 * j] * ask[2] + before[3 * j + 1] * ask[3] + before[3 * j + 2] * ask[4];
        for (int i = 0; i < 3; i++)
            answer[3 * m + i] = after[i] * u[0] + after[3 + i] * u[1] + after[6 + i] * u[2];
    }
    free(prefix);
}

int main(void) {
    static char plan[100005];
    int n, q;
    if (scanf("%d %d %s", &n, &q, plan) != 3) return 0;
    int* queries = (int*)malloc(5 * q * sizeof(int));
    int* answer = (int*)malloc(3 * q * sizeof(int));
    for (int i = 0; i < 5 * q; i++) scanf("%d", &queries[i]);
    final_spots(n, plan, q, queries, answer);
    for (int i = 0; i < q; i++) printf("%d %d %d\n", answer[3 * i], answer[3 * i + 1], answer[3 * i + 2]);
    free(queries);
    free(answer);
    return 0;
}
