#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Summary {
    int good, bad;
    long long total;
    char top[11];
};

void read_record(char *line, struct Summary *s) {
    // TODO: your code here
}

static char line[600010];

int main(void) {
    int t;
    if (scanf("%d ", &t) != 1) return 0;
    while (t--) {
        struct Summary s = {0, 0, 0, ""};
        if (!fgets(line, sizeof line, stdin)) line[0] = '\0';
        line[strcspn(line, "\r\n")] = '\0';
        read_record(line, &s);
        printf("%d %d %lld %s\n", s.good, s.bad, s.total, s.top);
    }
    return 0;
}
