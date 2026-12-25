#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[2005], back[2005], holder[2005], job[2005];
static int next_a[10005], to_b[10005], next_b[10005], to_a[10005];
static char seen[2005];

static int place(int a) {
    for (int e = head[a]; e >= 0; e = next_a[e]) {
        int b = to_b[e];
        if (seen[b]) continue;
        seen[b] = 1;
        if (!holder[b] || place(holder[b])) {
            holder[b] = a;
            job[a] = b;
            return 1;
        }
    }
    return 0;
}

static int reach(int count, const int* first, const int* link, const int* end, const int* mine, const int* other) {
    static char found[2005];
    static int todo[2005];
    int size = 0;
    memset(found, 0, sizeof(found));
    for (int x = 1; x <= count; x++)
        if (!mine[x]) {
            found[x] = 1;
            todo[size++] = x;
        }
    for (int i = 0; i < size; i++)
        for (int e = first[todo[i]]; e >= 0; e = link[e]) {
            int z = other[end[e]];
            if (z && !found[z]) {
                found[z] = 1;
                todo[size++] = z;
            }
        }
    return size;
}

/* pair i: karigar who[i] can do order what[i]. Returns the number of useful lessons. */
long long count_lessons(int p, int q, int m, const int* who, const int* what) {
    memset(head, -1, sizeof(head));
    memset(back, -1, sizeof(back));
    memset(holder, 0, sizeof(holder));
    memset(job, 0, sizeof(job));
    for (int i = 0; i < m; i++) {
        to_b[i] = what[i];
        next_a[i] = head[who[i]];
        head[who[i]] = i;
        to_a[i] = who[i];
        next_b[i] = back[what[i]];
        back[what[i]] = i;
    }
    int grew = 1;
    while (grew) {
        grew = 0;
        memset(seen, 0, sizeof(seen));
        for (int a = 1; a <= p; a++)
            if (!job[a] && place(a)) grew = 1;
    }
    long long free_side = reach(p, head, next_a, to_b, job, holder);
    long long order_side = reach(q, back, next_b, to_a, holder, job);
    return free_side * order_side;
}

int main(void) {
    int p, q, m;
    if (scanf("%d %d %d", &p, &q, &m) != 3) return 0;
    int *who = malloc((m + 1) * sizeof(int)), *what = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &who[i], &what[i]);
    printf("%lld\n", count_lessons(p, q, m, who, what));
    free(who); free(what);
    return 0;
}
