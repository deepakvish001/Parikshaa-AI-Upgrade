#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long hidden_n, hidden_s, hidden_len, limit, used;

static int ask(int bed) {
    if (++used > limit) {
        printf("Too many questions\n");
        exit(0);
    }
    return ((bed - hidden_s) % hidden_n + hidden_n) % hidden_n < hidden_len;
}

/* low is the number L. ask(i) is 1 if the button of bed i is dead. Write the first and the last dead bed. */
void find_dead(int n, int low, int* first, int* last) {
    int count = (int)(((long long)n + low - 1) / low);
    int* spots = (int*)malloc(count * sizeof(int));
    char* seen = (char*)malloc(count);
    for (int j = 0; j < count; j++) {
        spots[j] = (int)(1 + (long long)j * low);
        seen[j] = (char)ask(spots[j]);
    }
    for (int j = 0; j < count; j++) {
        int p = (j + count - 1) % count;
        if (seen[j] == seen[p]) continue;
        long long before = spots[p];
        int lo = 0, hi = (int)(((spots[j] - before) % n + n) % n);
        while (hi - lo > 1) {
            int mid = lo + (hi - lo) / 2;
            int dead = ask((int)((before - 1 + mid) % n + 1));
            if (dead == seen[p]) lo = mid;
            else hi = mid;
        }
        if (seen[j]) *first = (int)((before - 1 + hi) % n + 1);
        else *last = (int)((before - 1 + lo) % n + 1);
    }
    free(spots);
    free(seen);
}

int main(void) {
    int n, low, s, length;
    if (scanf("%d %d %d %d", &n, &low, &s, &length) != 4) return 0;
    int bits = 0;
    while ((1LL << bits) < low) bits++;
    hidden_n = n;
    hidden_s = s;
    hidden_len = length;
    limit = ((long long)n + low - 1) / low + 2 * bits;
    int first = 0, last = 0;
    find_dead(n, low, &first, &last);
    printf("%d %d\n", first, last);
    return 0;
}
