#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* value[i] belongs to room i + 1, link i joins rooms a[i] and b[i]. Return 0, 1 or -1. */
int one_link(int n, const long long* value, int m, const int* a, const int* b) {
    static int first[30005], nxt[60005], to[60005], colour[30005], group[30005];
    for (int i = 0; i < n; i++) {
        first[i] = -1;
        colour[i] = 0;
    }
    for (int i = 0; i < 2 * m; i++) {
        int from = (i % 2 ? b[i / 2] : a[i / 2]) - 1;
        to[i] = (i % 2 ? a[i / 2] : b[i / 2]) - 1;
        nxt[i] = first[from];
        first[from] = i;
    }
    int odd_group_exists = 0, bad = 0;
    int two[2], size[2];
    long long diffs[2], totals[2];
    for (int start = 0; start < n; start++) {
        if (colour[start]) continue;
        colour[start] = 1;
        group[0] = start;
        int count = 1, two_colour = 1;
        long long diff = 0, total = 0;
        for (int head = 0; head < count; head++) {
            int room = group[head];
            diff += colour[room] * value[room];
            total += value[room];
            for (int e = first[room]; e >= 0; e = nxt[e]) {
                int other = to[e];
                if (!colour[other]) {
                    colour[other] = -colour[room];
                    group[count++] = other;
                } else if (colour[other] == colour[room]) {
                    two_colour = 0;
                }
            }
        }
        if (!two_colour) odd_group_exists = 1;
        if (two_colour ? diff != 0 : total % 2 != 0) {
            if (bad < 2) {
                two[bad] = two_colour;
                size[bad] = count;
                diffs[bad] = diff;
                totals[bad] = total;
            }
            bad++;
        }
    }
    if (bad == 0) return 0;
    if (bad > 2) return -1;
    int ok;
    if (bad == 1) {
        ok = two[0] && totals[0] % 2 == 0 && (size[0] >= 3 || odd_group_exists);
    } else {
        if (!(two[0] && two[1])) ok = (totals[0] + totals[1]) % 2 == 0;
        else if (size[0] == 1 && size[1] == 1) ok = diffs[0] == diffs[1];
        else ok = llabs(diffs[0]) == llabs(diffs[1]);
    }
    return ok ? 1 : -1;
}

int main(void) {
    static long long value[30005];
    static int a[30005], b[30005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &value[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", one_link(n, value, m, a, b));
    return 0;
}
