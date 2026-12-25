#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* sort_cost;

static int by_cost(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    if (sort_cost[a] != sort_cost[b]) return sort_cost[a] - sort_cost[b];
    return a - b;
}
/* Writes the result, the fewest changes and one answer for every member. Returns the number of members. */
int locked_changes(const char* motion, int* result, int* fewest, int* answers) {
    int len = (int)strlen(motion);
    int* value = (int*)calloc(len + 1, sizeof(int));
    int* needK = (int*)calloc(len + 1, sizeof(int));
    int* up = (int*)calloc(len + 1, sizeof(int));
    int* start = (int*)calloc(len + 2, sizeof(int));
    int* stack = (int*)calloc(len + 1, sizeof(int));
    int total = 0, top = 0, number = 0;
    for (int i = 0; i < len; i++) {
        char ch = motion[i];
        if (ch >= '0' && ch <= '9') {
            number = number * 10 + (ch - '0');
            char after = motion[i + 1];
            if ((after >= '0' && after <= '9') || after == '(') continue;
            up[total] = top > 0 ? stack[top - 1] : -1;
            value[total++] = number;
            number = 0;
        } else if (ch == '(') {
            up[total] = top > 0 ? stack[top - 1] : -1;
            stack[top++] = total;
            needK[total++] = number;
            number = 0;
        } else if (ch == ')') {
            top--;
        }
    }
    for (int c = 1; c < total; c++) start[up[c] + 1]++;
    for (int v = 0; v < total; v++) start[v + 1] += start[v];
    int* kids = (int*)calloc(total + 1, sizeof(int));
    int* fill = (int*)calloc(total + 1, sizeof(int));
    for (int v = 0; v < total; v++) fill[v] = start[v];
    for (int c = 1; c < total; c++) kids[fill[up[c]]++] = c;
    const int huge = 1000000000;
    int* cost = (int*)calloc(total, sizeof(int));
    int* take = (int*)calloc(total, sizeof(int));
    int* spare = (int*)calloc(total, sizeof(int));
    int* other = (int*)calloc(total + 1, sizeof(int));
    for (int v = 0; v < total; v++) cost[v] = 1, spare[v] = huge;
    sort_cost = cost;
    for (int v = total - 1; v >= 0; v--) {
        int a = start[v], b = start[v + 1];
        if (a == b) continue;
        int yes = 0;
        for (int i = a; i < b; i++) yes += value[kids[i]];
        value[v] = yes >= needK[v];
        take[v] = value[v] ? yes - needK[v] + 1 : needK[v] - yes;
        int s = 0, o = 0;
        for (int i = a; i < b; i++) {
            int c = kids[i];
            if (value[c] == value[v]) kids[a + s++] = c;
            else other[o++] = c;
        }
        for (int r = 0; r < o; r++) kids[a + s + r] = other[r];
        qsort(kids + a, s, sizeof(int), by_cost);
        int sum = 0;
        for (int r = 0; r < take[v]; r++) sum += cost[kids[a + r]];
        cost[v] = sum;
        if (s > take[v]) spare[v] = cost[kids[a + take[v]]];
    }
    int* limit = (int*)calloc(total, sizeof(int));
    int* plus = (int*)calloc(total, sizeof(int));
    limit[0] = huge;
    int members = 0;
    for (int v = 0; v < total; v++) {
        if (start[v] == start[v + 1]) {
            int best = limit[v] + plus[v];
            answers[members++] = best < huge / 2 ? best : -1;
            continue;
        }
        for (int i = start[v]; i < start[v + 1]; i++) {
            int c = kids[i];
            if (i - start[v] < take[v]) {
                int more = cost[v] - cost[c];
                limit[c] = spare[v] < limit[v] - more ? spare[v] : limit[v] - more;
                plus[c] = plus[v] + more;
            } else {
                limit[c] = 0;
                plus[c] = cost[0];
            }
        }
    }
    *result = value[0];
    *fewest = cost[0];
    free(value); free(needK); free(up); free(start); free(stack); free(kids); free(fill);
    free(cost); free(take); free(spare); free(other); free(limit); free(plus);
    return members;
}

int main(void) {
    static char motion[300005];
    static int answers[300005];
    if (scanf("%300000s", motion) != 1) return 0;
    int result, fewest;
    int members = locked_changes(motion, &result, &fewest, answers);
    printf("%d %d\n", result, fewest);
    for (int i = 0; i < members; i++) printf("%d%c", answers[i], i + 1 < members ? ' ' : '\n');
    return 0;
}
