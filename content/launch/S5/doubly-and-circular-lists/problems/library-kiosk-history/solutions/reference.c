#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Every opened page is a node in one array pool: node k has the page name[k],
   the link back prv[k] and the link forward nxt[k] (-1 = none). */
#define MAXN 50005
static char name[MAXN][12];
static int prv[MAXN], nxt[MAXN];
static int used = 0;
static int cur = 0;

int new_node(const char *page) {
    strcpy(name[used], page);
    prv[used] = -1;
    nxt[used] = -1;
    return used++;
}

const char *visit_page(const char *page) {
    /* Open a new page right after the current one; the old forward part is cut off. */
    int node = new_node(page);
    prv[node] = cur;
    nxt[cur] = node;
    cur = node;
    return name[cur];
}

const char *go_back(long long k) {
    /* Walk back at most k pages; stop early at the first page (prv = -1). */
    long long steps = 0;
    while (steps < k && prv[cur] != -1) {
        cur = prv[cur];
        steps++;
    }
    return name[cur];
}

const char *go_forward(long long k) {
    /* Walk forward at most k pages; stop early at the last page (nxt = -1). */
    long long steps = 0;
    while (steps < k && nxt[cur] != -1) {
        cur = nxt[cur];
        steps++;
    }
    return name[cur];
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    new_node("home");
    char cmd[16], arg[16];
    for (int i = 0; i < q; i++) {
        scanf("%15s %15s", cmd, arg);
        const char *page;
        if (strcmp(cmd, "visit") == 0) page = visit_page(arg);
        else if (strcmp(cmd, "back") == 0) page = go_back(atoll(arg));
        else page = go_forward(atoll(arg));
        puts(page);
    }
    return 0;
}
