#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Line i joins seats u[i] and v[i]. Writes the player of day d (from 0) on seat s to sheet[d * (m + 1) + s - 1]. */
void camp_sheets(int m, const int* u, const int* v, int* sheet) {
    static char joined[302][302];
    int deg[302] = {0}, side[302], label[302] = {0}, todo[302], used[2] = {0, 0}, order[302];
    int size = 0, count_order = 0;
    memset(joined, 0, sizeof(joined));
    for (int i = 0; i < m; i++) {
        joined[u[i]][v[i]] = joined[v[i]][u[i]] = 1;
        deg[u[i]]++;
        deg[v[i]]++;
    }
    for (int s = 0; s < 302; s++) side[s] = -1;
    side[1] = 0;
    todo[size++] = 1;
    for (int i = 0; i < size; i++)
        for (int s = 1; s <= m + 1; s++)
            if (joined[todo[i]][s] && side[s] < 0) {
                side[s] = 1 - side[todo[i]];
                todo[size++] = s;
            }
    int start = 1;
    for (int s = 1; s <= m + 1; s++) {
        int inner = 0;
        for (int t = 1; t <= m + 1; t++) inner += joined[s][t] && deg[t] > 1;
        if (deg[s] > 1 && inner < 2) start = s;
    }
    order[count_order++] = start;
    if (m == 1) order[count_order++] = 2;
    int at = m == 1 ? 0 : start, before = 0;
    while (at) {
        int then = 0;
        for (int t = 1; t <= m + 1; t++) {
            if (!joined[at][t]) continue;
            if (deg[t] == 1) order[count_order++] = t;
            else if (t != before) then = t;
        }
        if (then) order[count_order++] = then;
        before = at;
        at = then;
    }
    for (int i = 0; i < count_order; i++) label[order[i]] = used[side[order[i]]]++;
    for (int day = 0; day < m; day++)
        for (int s = 1; s <= m + 1; s++) sheet[day * (m + 1) + s - 1] = (label[s] + (side[s] ? m - day : day)) % m + 1;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    int* sheet = (int*)calloc(m * (m + 1), sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    camp_sheets(m, u, v, sheet);
    for (int i = 0; i < m * (m + 1); i++) printf("%d%c", sheet[i], (i + 1) % (m + 1) ? ' ' : '\n');
    free(u);
    free(v);
    free(sheet);
    return 0;
}
