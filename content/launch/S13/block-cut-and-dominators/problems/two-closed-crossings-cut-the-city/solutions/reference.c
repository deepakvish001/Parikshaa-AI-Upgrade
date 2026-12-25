#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* crossing v is split: enter 2v, leave 2v + 1; arc e and its back arc e ^ 1 */
enum { MANY = 9 };
static int start, goal, arcs, found;
static int *head, *link_to, *to, *room, *used, *fresh, *came;
static char* seen;

static void half_arc(int from, int b, int c) {
    to[arcs] = b;
    room[arcs] = c;
    link_to[arcs] = head[from];
    head[from] = arcs++;
}

static int add_route(void) {
    for (int a = 0; a <= goal; a++) came[a] = -1;
    came[start] = 0;
    fresh[0] = start;
    int size = 1;
    for (int i = 0; i < size; i++)
        for (int e = head[fresh[i]]; e >= 0; e = link_to[e])
            if (room[e] && came[to[e]] < 0) {
                came[to[e]] = e;
                fresh[size++] = to[e];
            }
    if (came[goal] < 0) return 0;
    for (int a = goal; a != start; a = to[came[a] ^ 1]) {
        room[came[a]]--;
        room[came[a] ^ 1]++;
    }
    return 1;
}

/* one route of the flow, without the depot, the airport and unbreakable crossings; returns its length */
static int follow_route(int* line) {
    int size = 0;
    for (int a = start; a != goal;) {
        int e = head[a];
        while (e % 2 || !used[e + 1]) e = link_to[e];
        used[e + 1]--;
        if (a % 2 == 0 && room[e] == 0) line[size++] = a / 2;
        a = to[e];
    }
    return size;
}

/* adds to fresh everything new that can be reached from a in the network that is left */
static void spread(int a) {
    if (seen[a]) return;
    seen[a] = 1;
    int i = found;
    fresh[found++] = a;
    for (; i < found; i++)
        for (int e = head[fresh[i]]; e >= 0; e = link_to[e])
            if (room[e] && !seen[to[e]]) {
                seen[to[e]] = 1;
                fresh[found++] = to[e];
            }
}

/* Road i goes from u[i] to v[i]. Returns the number of pairs. */
long long closing_pairs(int n, int m, const int* u, const int* v) {
    size_t total_arcs = 2 * (size_t)(n + m), nodes = 2 * (size_t)n + 2;
    start = 2;
    goal = 2 * n + 1;
    arcs = found = 0;
    head = (int*)malloc(nodes * sizeof(int));
    came = (int*)malloc(nodes * sizeof(int));
    fresh = (int*)malloc(nodes * sizeof(int));
    seen = (char*)calloc(nodes, 1);
    link_to = (int*)malloc(total_arcs * sizeof(int));
    to = (int*)malloc(total_arcs * sizeof(int));
    room = (int*)malloc(total_arcs * sizeof(int));
    used = (int*)malloc(total_arcs * sizeof(int));
    for (size_t a = 0; a < nodes; a++) head[a] = -1;
    for (int x = 1; x <= n; x++) { /* arc number 2x - 2 */
        half_arc(2 * x, 2 * x + 1, x == 1 || x == n ? MANY : 1);
        half_arc(2 * x + 1, 2 * x, 0);
    }
    for (int i = 0; i < m; i++) {
        half_arc(2 * u[i] + 1, 2 * v[i], MANY);
        half_arc(2 * v[i], 2 * u[i] + 1, 0);
    }
    int* line[2] = {(int*)malloc(n * sizeof(int)), (int*)malloc(n * sizeof(int))};
    int size[2];
    add_route();
    memcpy(used, room, total_arcs * sizeof(int));
    spread(start);
    size[0] = follow_route(line[0]);
    long long alone = 0;
    for (int i = 0; i < size[0]; i++) {
        int x = line[0][i];
        if (seen[2 * x + 1]) continue;
        alone++; /* nothing goes around x */
        room[2 * x - 2] = MANY;
        spread(2 * x + 1);
    }
    long long total = alone * (n - 2 - alone) + alone * (alone - 1) / 2;
    add_route();
    if (!add_route()) {
        memcpy(used, room, total_arcs * sizeof(int));
        int* side = (int*)calloc(n + 1, sizeof(int)); /* 1 on P, 2 on Q, 0 elsewhere */
        int* place = (int*)calloc(n + 1, sizeof(int));
        for (int s = 0; s < 2; s++) {
            size[s] = follow_route(line[s]);
            for (int i = 0; i < size[s]; i++) {
                side[line[s][i]] = s + 1;
                place[line[s][i]] = i + 1;
            }
        }
        /* limit[k][s][i]: the last place of route s that is reached when route k is cut at place i */
        int* limit[2][2];
        for (int k = 0; k < 2; k++) {
            limit[k][0] = (int*)calloc(n + 1, sizeof(int));
            limit[k][1] = (int*)calloc(n + 1, sizeof(int));
            memset(seen, 0, nodes);
            found = 0;
            spread(start);
            int deep[2] = {0, 0};
            for (int i = 1; i <= size[k]; i++) {
                spread(2 * line[k][i - 1]);
                for (int j = 0; j < found; j++) {
                    int a = fresh[j];
                    if (a == goal) deep[0] = deep[1] = n;
                    else if (a % 2 == 0 && side[a / 2] && place[a / 2] > deep[side[a / 2] - 1]) deep[side[a / 2] - 1] = place[a / 2];
                }
                found = 0;
                limit[k][0][i] = deep[0];
                limit[k][1][i] = deep[1];
            }
        }
        int* good = (int*)calloc(n + 1, sizeof(int)); /* how many of the first j places of Q can be cut */
        for (int j = 1; j <= size[1]; j++) good[j] = good[j - 1] + (limit[1][1][j] <= j);
        int high = 0;
        for (int i = 1; i <= size[0]; i++) {
            while (high < size[1] && limit[1][0][high + 1] <= i) high++;
            int low = limit[0][1][i] > 1 ? limit[0][1][i] : 1;
            if (limit[0][0][i] <= i && low <= high) total += good[high] - good[low - 1];
        }
        free(side);
        free(place);
        free(good);
        for (int k = 0; k < 4; k++) free(limit[k / 2][k % 2]);
    }
    int* old[] = {head, came, fresh, link_to, to, room, used, line[0], line[1]};
    for (int i = 0; i < 9; i++) free(old[i]);
    free(seen);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", closing_pairs(n, m, u, v));
    free(u);
    free(v);
    return 0;
}
