#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root_of[30001];

static int find_root(int x) {
    while (root_of[x] != x) x = root_of[x] = root_of[root_of[x]];
    return x;
}
/* Aisle i + 1 goes from a[i] to b[i]. Write the aisle numbers of all rounds one after another into order,
   the length of round r into size[r], and return the number of rounds. */
int sweep_rounds(int n, int m, const int* a, const int* b, int* order, int* size) {
    static int ahead[100000], next_one[100000], first[30001], extra[30001], head[30001], link[50001], who[50001];
    static int doors[100001], came[100001], circuit[100000];
    int total = 0, waiting = 0, rounds = 0, used = 0;
    for (int i = 0; i <= n; i++) {
        root_of[i] = i;
        first[i] = head[i] = -1;
    }
    for (int i = 0; i < m; i++) {
        ahead[total] = b[i];
        next_one[total] = first[a[i]];
        first[a[i]] = total++;
        extra[a[i]]++;
        extra[b[i]]--;
        root_of[find_root(a[i])] = find_root(b[i]);
    }
    for (int door = 1; door <= n; door++)
        for (int k = 0; k < -extra[door]; k++) {
            int group = find_root(door);
            who[waiting] = door;
            link[waiting] = head[group];
            head[group] = waiting++;
        }
    for (int door = 1; door <= n; door++)
        for (int k = 0; k < extra[door]; k++) {
            int group = find_root(door);
            int source = who[head[group]];
            head[group] = link[head[group]];
            ahead[total] = door;
            next_one[total] = first[source];
            first[source] = total++;
        }
    for (int start = 1; start <= n; start++) {
        if (first[start] < 0) continue;
        int top = 1, len = 0;
        doors[0] = start;
        came[0] = -1;
        while (top > 0) {
            int door = doors[top - 1];
            int e = first[door];
            if (e >= 0) {
                first[door] = next_one[e];
                doors[top] = ahead[e];
                came[top++] = e;
            } else {
                top--;
                if (came[top] >= 0) circuit[len++] = came[top];
            }
        }
        int cut = -1;
        for (int k = 0; k < len; k++)
            if (circuit[len - 1 - k] >= m) {
                cut = k;
                break;
            }
        int length = 0;
        for (int j = 1; j <= len; j++) {
            int e = circuit[len - 1 - (cut + j) % len];
            if (e < m) {
                order[used++] = e + 1;
                length++;
            } else {
                size[rounds++] = length;
                length = 0;
            }
        }
        if (length > 0) size[rounds++] = length;
    }
    return rounds;
}

int main(void) {
    static int a[50000], b[50000], order[50000], size[50000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int rounds = sweep_rounds(n, m, a, b, order, size);
    printf("%d\n", rounds);
    for (int r = 0, p = 0; r < rounds; r++) {
        printf("%d", size[r]);
        for (int k = 0; k < size[r]; k++) printf(" %d", order[p++]);
        printf("\n");
    }
    return 0;
}
