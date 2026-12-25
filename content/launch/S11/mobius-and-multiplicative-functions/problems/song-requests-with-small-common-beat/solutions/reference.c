#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TOP 100001
static int mu[TOP], cnt[TOP], start[TOP + 1], fillpos[TOP + 1], flat[1200000], pre[1300000];
int mix_counts(int q, int (*events)[3], long long* answers) {
    for (int d = 1; d < TOP; d++)
        for (int x = d; x < TOP; x += d) start[x + 1]++;
    for (int x = 1; x <= TOP; x++) start[x] += start[x - 1];
    memcpy(fillpos, start, sizeof(start));
    mu[1] = 1;
    for (int d = 1; d < TOP; d++) {
        for (int x = 2 * d; x < TOP; x += d) mu[x] -= mu[d];
        for (int x = d; x < TOP; x += d) flat[fillpos[x]++] = d;
    }
    for (int d = 1; d < TOP; d++) {
        int base = start[d] + d;
        pre[base] = 0;
        for (int i = start[d]; i < start[d + 1]; i++) pre[base + i - start[d] + 1] = pre[base + i - start[d]] + mu[d / flat[i]];
    }
    int m = 0;
    for (int e = 0; e < q; e++) {
        int kind = events[e][0], x = events[e][1], k = events[e][2];
        if (kind != 3) {
            for (int i = start[x]; i < start[x + 1]; i++) cnt[flat[i]] += kind == 1 ? 1 : -1;
            continue;
        }
        long long total = 0;
        for (int i = start[x]; i < start[x + 1]; i++) {
            int d = flat[i];
            int lo = start[d], hi = start[d + 1];
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (flat[mid] <= k) lo = mid + 1;
                else hi = mid;
            }
            total += (long long)cnt[d] * pre[start[d] + d + lo - start[d]];
        }
        answers[m++] = total;
    }
    return m;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int(*events)[3] = calloc(q, sizeof(*events));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &events[i][0], &events[i][1]);
        if (events[i][0] == 3) scanf("%d", &events[i][2]);
    }
    int m = mix_counts(q, events, answers);
    for (int i = 0; i < m; i++) printf("%lld\n", answers[i]);
    free(events);
    free(answers);
    return 0;
}
