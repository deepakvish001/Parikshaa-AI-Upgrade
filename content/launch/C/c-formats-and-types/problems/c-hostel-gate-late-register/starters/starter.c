#include <stdio.h>
#include <stdlib.h>
#include <string.h>

const char *read_register(long long *entries, long long *total) {
    // TODO: your code here
    return "end";
}

int main(void) {
    long long entries = 0, total = 0;
    const char *reason = read_register(&entries, &total);
    double average = entries > 0 ? (double)total / entries : 0.0;
    printf("entries=%lld total=%lld average=%.2f stop=%s\n", entries, total, average, reason);
    return 0;
}
