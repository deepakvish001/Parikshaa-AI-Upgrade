#include <stdio.h>
#include <string.h>

static char line[200005];

int main(void) {
    if (!fgets(line, sizeof line, stdin)) line[0] = '\0';
    long long count = 0, total = 0; /* the total can pass 2^31, so long long */
    int n = (int)strlen(line);
    int i = 0;
    while (i < n) {
        if (line[i] == ' ' || line[i] == '\n' || line[i] == '\r') { i++; continue; }
        int j = i;
        while (j < n && line[j] != ' ' && line[j] != '\n' && line[j] != '\r') j++;
        /* The token is line[i .. j-1]: one optional sign, then at least 1 digit, nothing else. */
        int start = (line[i] == '+' || line[i] == '-') ? i + 1 : i;
        int ok = start < j;
        long long v = 0;
        for (int k = start; k < j && ok; k++) {
            if (line[k] < '0' || line[k] > '9') ok = 0;
            else v = v * 10 + (line[k] - '0');
        }
        if (ok) {
            count++;
            total += (line[i] == '-') ? -v : v;
        }
        i = j;
    }
    printf("%lld %lld\n", count, total);
    return 0;
}
