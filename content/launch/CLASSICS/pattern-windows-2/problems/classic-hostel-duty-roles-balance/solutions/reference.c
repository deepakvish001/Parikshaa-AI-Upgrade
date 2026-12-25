#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int fits(const int* out, int limit) {
    return out['B'] <= limit && out['P'] <= limit && out['S'] <= limit && out['F'] <= limit;
}

/* roster has letters B, P, S, F. Return the length of the shortest block. */
int shortest_rewrite(const char* roster) {
    int n = (int)strlen(roster), limit = n / 4;
    int out[128] = {0};
    for (int i = 0; i < n; i++) out[(int)roster[i]]++;
    if (fits(out, limit)) return 0;
    int best = n, left = 0;
    for (int right = 0; right < n; right++) {
        out[(int)roster[right]]--;
        while (fits(out, limit)) {
            if (right - left + 1 < best) best = right - left + 1;
            out[(int)roster[left]]++;
            left++;
        }
    }
    return best;
}

int main(void) {
    static char roster[100005];
    if (scanf("%100000s", roster) != 1) return 0;
    printf("%d\n", shortest_rewrite(roster));
    return 0;
}
