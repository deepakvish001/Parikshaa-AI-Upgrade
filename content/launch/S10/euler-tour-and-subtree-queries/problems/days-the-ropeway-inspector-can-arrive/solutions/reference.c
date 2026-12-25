#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[u] for u = 2..n. Write the possible days into days, smallest first, and return how many. */
int arrival_days(int n, const int *parent, int v, int *days) {
    static int head[100005], nxt[100005], order[100005], size[100005], many[100005];
    static unsigned long long reach[1600];
    for (int u = 2; u <= n; u++) {
        nxt[u] = head[parent[u]];
        head[parent[u]] = u;
    }
    order[0] = 1;
    for (int i = 0, len = 1; i < len; i++)
        for (int c = head[order[i]]; c != 0; c = nxt[c]) order[len++] = c;
    for (int u = 1; u <= n; u++) size[u] = 1;
    for (int i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
    int before = 0;
    for (int at = v; at != 1; at = parent[at]) {
        for (int c = head[parent[at]]; c != 0; c = nxt[c])
            if (c != at) many[size[c]]++;
        before++;
    }
    int total_words = n / 64 + 1;
    reach[0] = 1;
    for (int s = 1; s <= n; s++) {
        for (int left = many[s], part = 1; left > 0; part *= 2) {
            int take = part < left ? part : left;
            int shift = s * take, words = shift / 64, bits = shift % 64;
            for (int i = total_words - 1; i >= words; i--) {
                unsigned long long moved = reach[i - words] << bits;
                if (bits != 0 && i > words) moved |= reach[i - words - 1] >> (64 - bits);
                reach[i] |= moved;
            }
            left -= take;
        }
    }
    int count = 0;
    for (int i = 0; i < n; i++)
        if (reach[i / 64] >> (i % 64) & 1) days[count++] = before + 1 + i;
    return count;
}

int main(void) {
    static int parent[100005], days[100005];
    int n, v;
    if (scanf("%d %d", &n, &v) != 2) return 0;
    for (int u = 2; u <= n; u++) if (scanf("%d", &parent[u]) != 1) return 0;
    int count = arrival_days(n, parent, v, days);
    for (int i = 0; i < count; i++) printf("%d ", days[i]);
    printf("\n");
    return 0;
}
