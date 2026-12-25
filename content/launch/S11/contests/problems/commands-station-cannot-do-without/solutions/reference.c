#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the needed command numbers into found and returns how many there are. */
int needed_commands(int n, const long long* c, int* found) {
    long long vec[60] = {0};
    unsigned long long made[60] = {0}, replaceable = 0;
    int owner[60];
    int size = 0;
    for (int i = 0; i < n; i++) {
        long long v = c[i];
        unsigned long long used = 0;
        int top = -1;
        for (int b = 59; b >= 0; b--) {
            if (!(v >> b & 1)) continue;
            if (!vec[b]) {
                top = b;
                break;
            }
            v ^= vec[b];
            used ^= made[b];
        }
        if (top >= 0) {
            vec[top] = v;
            made[top] = used | (1ULL << size);
            owner[size++] = i + 1;
        } else {
            replaceable |= used;
        }
    }
    int count = 0;
    for (int k = 0; k < size; k++) {
        if (!(replaceable >> k & 1)) found[count++] = owner[k];
    }
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* c = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    int found[64];
    int count = needed_commands(n, c, found);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf("%d%c", found[i], i + 1 < count ? ' ' : '\n');
    free(c);
    return 0;
}
