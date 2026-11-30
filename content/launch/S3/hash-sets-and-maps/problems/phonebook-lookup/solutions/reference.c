#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no hash map, so here is a small one: open addressing over 2^16 slots (more than
   2 * n), keyed by the name. Saving a name that is already there overwrites its number. */
#define SIZE (1u << 16)
static char names[SIZE][11], nums[SIZE][11];
static char used[SIZE];

static unsigned slot_of(const char *s) {
    unsigned h = 2166136261u;
    for (; *s; s++) h = (h ^ (unsigned char)*s) * 16777619u;
    return h & (SIZE - 1);
}

static int find_slot(const char *name) {
    unsigned s = slot_of(name);
    while (used[s] && strcmp(names[s], name) != 0) s = (s + 1) & (SIZE - 1);
    return (int)s;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char name[16], num[16];
    for (int i = 0; i < n; i++) {
        if (scanf("%15s %15s", name, num) != 2) return 0;
        int s = find_slot(name);
        used[s] = 1;
        strcpy(names[s], name);
        strcpy(nums[s], num);
    }
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        if (scanf("%15s", name) != 1) return 0;
        int s = find_slot(name);
        const char *ans = used[s] ? nums[s] : "NOT FOUND";
        size_t k = strlen(ans);
        memcpy(out + len, ans, k);
        len += k;
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
