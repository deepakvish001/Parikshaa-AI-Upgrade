#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[50001], members[50001], flip_[50001], born[50001];
/* diary holds q rows kind, a, b, t. Write line and 0/1 (or -1, -1) per question; return the number of questions. */
int since_when(int n, int q, const int* diary, int* lines, int* sides) {
    int answered = 0;
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        members[i] = 1;
        flip_[i] = 0;
        born[i] = 1 << 30;
    }
    for (int line = 1; line <= q; line++) {
        const int* row = diary + 4 * (line - 1);
        int a = row[1], b = row[2];
        if (row[0] == 1) {
            int pa = 0, pb = 0;
            while (parent[a] != a) { pa ^= flip_[a]; a = parent[a]; }
            while (parent[b] != b) { pb ^= flip_[b]; b = parent[b]; }
            if (a != b) {
                if (members[a] < members[b]) { int s = a; a = b; b = s; }
                parent[b] = a;
                flip_[b] = pa ^ pb ^ row[3];
                born[b] = line;
                members[a] += members[b];
            }
            continue;
        }
        int last = 0, side = 0;
        while (a != b) {
            if (born[a] > born[b]) { int s = a; a = b; b = s; }
            if (parent[a] == a) { last = side = -1; break; }
            last = born[a];
            side ^= flip_[a];
            a = parent[a];
        }
        lines[answered] = last;
        sides[answered] = side;
        answered++;
    }
    return answered;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* diary = (int*)calloc((size_t)q * 4, sizeof(int));
    for (int i = 0; i < q; i++) {
        int* row = diary + 4 * i;
        if (scanf("%d %d %d", &row[0], &row[1], &row[2]) != 3) return 0;
        if (row[0] == 1 && scanf("%d", &row[3]) != 1) return 0;
    }
    int* lines = (int*)calloc(q, sizeof(int));
    int* sides = (int*)calloc(q, sizeof(int));
    int count = since_when(n, q, diary, lines, sides);
    for (int i = 0; i < count; i++) {
        if (lines[i] < 0) puts("unknown");
        else printf("%d %s\n", lines[i], sides[i] ? "different" : "same");
    }
    free(diary);
    free(lines);
    free(sides);
    return 0;
}
