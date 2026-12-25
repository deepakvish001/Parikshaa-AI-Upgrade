#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Summary {
    int good, bad;
    long long total;
    char top[11];
};

void read_record(char *line, struct Summary *s) {
    long long best = 0;
    s->good = s->bad = 0;
    s->total = 0;
    strcpy(s->top, "-");
    for (size_t i = 0; i < strlen(line); i++)
        if (line[i] == ' ') line[i] = ',';
    char *entry = line;
    while (entry != NULL) {
        char *end = strchr(entry, ';');
        if (end != NULL) *end = '\0';
        char *field[3];
        int k = 0;
        for (char *f = strtok(entry, ", "); f != NULL; f = strtok(NULL, ", ")) {
            if (k < 3) field[k] = f;
            k++;
        }
        if (k == 3) {
            long long amount = (long long)atoi(field[1]) * atoi(field[2]);
            s->good++;
            s->total += amount;
            if (amount > best) {
                best = amount;
                strcpy(s->top, field[0]);
            }
        } else if (k > 0) {
            s->bad++;
        }
        entry = end != NULL ? end + 1 : NULL;
    }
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
