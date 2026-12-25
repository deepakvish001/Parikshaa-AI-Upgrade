#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 21)
static unsigned long long keys[SLOTS];
static int place[SLOTS];

/* index of the entry of (group, title); made when absent and make != 0, else -1 */
static int entry_of(int group, int title, int make, int* count) {
    unsigned long long key = ((unsigned long long)group << 32) | (unsigned int)title;
    unsigned int at = (unsigned int)((key * 0x9E3779B97F4A7C15ULL) >> 43);
    while (keys[at]) {
        if (keys[at] == key) return place[at];
        at = (at + 1) & (SLOTS - 1);
    }
    if (!make) return -1;
    keys[at] = key;
    place[at] = (*count)++;
    return place[at];
}

static int root(int* parent, int v) {
    while (parent[v] != v) {
        parent[v] = parent[parent[v]];
        v = parent[v];
    }
    return v;
}

/* holding j: (hb[j], ht[j]); reader i: (rb[i], rt[i]); link of day d: (a[d-1], b[d-1]).
   Write the day of reader i into days[i]. */
void served_days(int n, int h, const int* hb, const int* ht, int r, const int* rb, const int* rt,
                 int m, const int* a, const int* b, int* days) {
    /* every move of an entry to another group may add one key: at most (h + r) log n keys */
    int cap = 800000;
    int* title = (int*)malloc(cap * sizeof(int));
    char* held = (char*)calloc(cap, 1);
    int* first = (int*)calloc(cap, sizeof(int)); /* waiting list: 1-based reader, 0 = none */
    int* last = (int*)calloc(cap, sizeof(int));
    int* more = (int*)calloc(r + 1, sizeof(int));
    int* link = (int*)calloc(cap, sizeof(int));  /* next entry of the same group, 1-based */
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int count = 0;
    for (int v = 0; v <= n; v++) parent[v] = v;
    for (int i = 0; i < h + r; i++) {
        int g = i < h ? hb[i] : rb[i - h], t = i < h ? ht[i] : rt[i - h];
        int before = count;
        int e = entry_of(g, t, 1, &count);
        if (count > before) {
            title[e] = t;
            link[e] = head[g];
            head[g] = e + 1;
            size[g]++;
        }
        if (i < h) {
            held[e] = 1;
        } else if (held[e]) {
            days[i - h] = 0;
        } else {
            int who = i - h + 1;
            days[i - h] = -1;
            more[who] = first[e];
            if (!first[e]) last[e] = who;
            first[e] = who;
        }
    }
    for (int day = 1; day <= m; day++) {
        int x = root(parent, a[day - 1]), y = root(parent, b[day - 1]);
        if (x == y) continue;
        if (size[x] < size[y]) {
            int t = x;
            x = y;
            y = t;
        }
        parent[y] = x;
        for (int at = head[y], next; at; at = next) {
            int e = at - 1;
            next = link[e];
            int before = count;
            int f = entry_of(x, title[e], 1, &count);
            if (count > before) {
                title[f] = title[e];
                held[f] = held[e];
                first[f] = first[e];
                last[f] = last[e];
                link[f] = head[x];
                head[x] = f + 1;
                size[x]++;
            } else if (held[f] || held[e]) {
                for (int who = first[f]; who; who = more[who]) days[who - 1] = day;
                for (int who = first[e]; who; who = more[who]) days[who - 1] = day;
                held[f] = 1;
                first[f] = 0;
            } else if (first[e]) {
                if (!first[f]) {
                    first[f] = first[e];
                } else {
                    more[last[f]] = first[e];
                }
                last[f] = last[e];
            }
        }
    }
    free(title); free(held); free(first); free(last); free(more); free(link); free(head); free(size); free(parent);
}

int main(void) {
    int n, h, r, m;
    if (scanf("%d %d %d %d", &n, &h, &r, &m) != 4) return 0;
    int* hb = (int*)malloc((h + 1) * sizeof(int));
    int* ht = (int*)malloc((h + 1) * sizeof(int));
    int* rb = (int*)malloc(r * sizeof(int));
    int* rt = (int*)malloc(r * sizeof(int));
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* days = (int*)malloc(r * sizeof(int));
    for (int i = 0; i < h; i++) scanf("%d %d", &hb[i], &ht[i]);
    for (int i = 0; i < r; i++) scanf("%d %d", &rb[i], &rt[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    served_days(n, h, hb, ht, r, rb, rt, m, a, b, days);
    for (int i = 0; i < r; i++) printf("%d ", days[i]);
    printf("\n");
    return 0;
}
