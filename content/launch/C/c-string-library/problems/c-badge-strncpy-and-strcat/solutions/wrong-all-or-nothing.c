#include <stdio.h>
#include <string.h>

void make_badge(char *badge, int w, const char *name, const char *dept) {
    strncpy(badge, name, (size_t)w);
    badge[w] = '\0';
    if (strlen(name) + 1 + strlen(dept) <= (size_t)w) {
        strcat(badge, "-");
        strcat(badge, dept);
    }
}

static char area[1000];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int w;
        char name[61], dept[31];
        scanf("%d %60s %30s", &w, name, dept);
        memset(area, '#', sizeof area);
        area[500] = '\0';
        area[sizeof area - 1] = '\0';
        make_badge(area, w, name, dept);
        int ok = memchr(area, '\0', (size_t)w + 1) != NULL;
        for (int i = w + 1; i < 500; i++)
            if (area[i] != '#') ok = 0;
        if (ok) printf("[%s]\n", area);
        else puts("BROKEN");
    }
    return 0;
}
