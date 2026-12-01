#include <stdio.h>
#include <string.h>

/* C has no hash map, so here is a small one: open addressing over 2^18 slots (more than
   2 * n), keyed by the name, holding a count. */
#define SIZE (1u << 18)
static char names[SIZE][11];
static int counts[SIZE];

static unsigned slot_of(const char *s) {
    unsigned h = 2166136261u;
    for (; *s; s++) h = (h ^ (unsigned char)*s) * 16777619u;
    return h & (SIZE - 1);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char name[16];
    for (int i = 0; i < n; i++) {
        if (scanf("%15s", name) != 1) return 0;
        unsigned s = slot_of(name);
        while (counts[s] && strcmp(names[s], name) != 0) s = (s + 1) & (SIZE - 1);
        if (!counts[s]) strcpy(names[s], name);
        counts[s]++;
    }
    int best = -1;
    for (unsigned s = 0; s < SIZE; s++) {
        if (!counts[s]) continue;
        if (best < 0 || counts[s] > counts[best] || (counts[s] == counts[best] && strcmp(names[s], names[best]) < 0))
            best = (int)s;
    }
    printf("%s %d\n", names[best], counts[best]);
    return 0;
}
