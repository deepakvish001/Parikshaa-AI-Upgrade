#include <stdio.h>
#include <stdlib.h>
#include <string.h>

const char *read_register(long long *entries, long long *total) {
    int room = 0, minutes = 0;
    int got;
    *entries = 0;
    *total = 0;
    while ((got = scanf("%d %d", &room, &minutes)) != EOF) {
        if (got == 2) {
            *entries += 1;
            *total += minutes;
        } else if (scanf("%*s") == EOF) {
            break;
        }
    }
    if (got == EOF) return "end";
    if (got == 1) return "half";
    return "junk";
}

int main(void) {
    long long entries = 0, total = 0;
    const char *reason = read_register(&entries, &total);
    double average = entries > 0 ? (double)total / entries : 0.0;
    printf("entries=%lld total=%lld average=%.2f stop=%s\n", entries, total, average, reason);
    return 0;
}
