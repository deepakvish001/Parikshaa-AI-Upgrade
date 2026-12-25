#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIZE 524288
#define SLOTS 120005
static int table_key[SIZE], table_slot[SIZE];
static int student[SLOTS], before[SLOTS], after[SLOTS], alive[SLOTS];
static long long clothes[SLOTS];

/* returns the cell of student s: its own cell, or the empty cell where it belongs */
static int cell(int s) {
    unsigned h = ((unsigned)s * 2654435761u) >> 13;
    while (table_key[h] != 0 && table_key[h] != s) h = (h + 1) & (SIZE - 1);
    return (int)h;
}

static void unlink_bag(int b) {
    after[before[b]] = after[b];
    before[after[b]] = before[b];
}

static void push_back(int b) {
    before[b] = before[0];
    after[b] = 0;
    after[before[0]] = b;
    before[0] = b;
}
/* events[i] = {type, s, c}. Writes each bag's student and clothes, front to back, and returns the number of bags. */
int laundry_line(int n, int limit, int (*events)[3], int* students, long long* counts) {
    int used = 0;
    for (int i = 0; i < n; i++) {
        int kind = events[i][0], s = events[i][1], c = events[i][2];
        int h = cell(s);
        int b = table_key[h] == s ? table_slot[h] : 0;
        if (b != 0 && !alive[b]) b = 0;
        if (kind == 1) {
            if (b == 0) {
                b = ++used;
                table_key[h] = s;
                table_slot[h] = b;
                student[b] = s;
                alive[b] = 1;
                push_back(b);
            }
            clothes[b] += c;
            if (clothes[b] > limit) {
                unlink_bag(b);
                push_back(b);
            }
        } else if (b != 0) {
            clothes[b] -= c;
            if (clothes[b] <= 0) {
                unlink_bag(b);
                alive[b] = 0;
            }
        }
    }
    int k = 0;
    for (int b = after[0]; b != 0; b = after[b]) {
        students[k] = student[b];
        counts[k] = clothes[b];
        k++;
    }
    return k;
}

int main(void) {
    static int events[SLOTS][3], students[SLOTS];
    static long long counts[SLOTS];
    int n, limit;
    if (scanf("%d %d", &n, &limit) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &events[i][0], &events[i][1], &events[i][2]);
    int k = laundry_line(n, limit, events, students, counts);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d %lld\n", students[i], counts[i]);
    return 0;
}
