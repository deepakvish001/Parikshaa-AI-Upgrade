#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns how many copies of t are cut from the first N letters of s repeated. */
long long count_cuts(const char* s, const char* t, long long N) {
    int n = strlen(s), m = strlen(t);
    int* fail = (int*)calloc(m, sizeof(int));
    for (int i = 1, k = 0; i < m; i++) {
        while (k && t[i] != t[k]) k = fail[k - 1];
        if (t[i] == t[k]) k++;
        fail[i] = k;
    }
    char* starts = (char*)calloc(n, 1);
    int any = 0;
    for (int i = 0, k = 0; i < n + m - 1; i++) {
        char letter = s[i % n];
        while (k && letter != t[k]) k = fail[k - 1];
        if (letter == t[k]) k++;
        if (k == m) {
            starts[(i - m + 1) % n] = 1;
            any = 1;
            k = fail[k - 1];
        }
    }
    if (!any) return 0;
    long long* step = (long long*)calloc(n, sizeof(long long));
    long long* old_pos = (long long*)calloc(n, sizeof(long long));
    long long* old_count = (long long*)calloc(n, sizeof(long long));
    for (int i = 2 * n - 1, nearest = 0; i >= 0; i--) {
        if (starts[i % n]) nearest = i;
        if (i < n) step[i] = nearest - i + m;
    }
    for (int i = 0; i < n; i++) old_pos[i] = -1;
    long long pos = 0, done = 0;
    while (pos + step[pos % n] <= N) {
        int place = pos % n;
        if (old_pos[place] >= 0) {
            long long lap = pos - old_pos[place], gain = done - old_count[place];
            long long rounds = (N - pos) / lap;
            pos += rounds * lap;
            done += rounds * gain;
            break;
        }
        old_pos[place] = pos;
        old_count[place] = done;
        pos += step[place];
        done++;
    }
    while (pos + step[pos % n] <= N) {
        pos += step[pos % n];
        done++;
    }
    return done;
}

int main(void) {
    static char s[100005], t[100005];
    long long N;
    if (scanf("%100000s %100000s %lld", s, t, &N) != 3) return 0;
    printf("%lld\n", count_cuts(s, t, N));
    return 0;
}
