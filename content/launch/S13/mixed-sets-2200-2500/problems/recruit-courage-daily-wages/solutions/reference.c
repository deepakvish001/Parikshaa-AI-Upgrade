#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int tree_size, high;
static long long now[60005], past[60005], diff[60005];
static int up_link[60005];

static void change(int i, long long d, int day) {
    diff[i] += d;
    for (; i <= tree_size; i += i & -i) {
        now[i] += d;
        past[i] += d * day;
    }
}

/* the last recruit with courage of at least limit; *have gets that courage */
static int last_at_least(long long limit, int day, long long* have) {
    int at = 0;
    *have = 0;
    for (int jump = high; jump > 0; jump /= 2) {
        int p = at + jump;
        if (p <= day && *have + now[p] >= limit) {
            at = p;
            *have += now[p];
        }
    }
    return at;
}

static long long wages(int i, int day) {
    long long value = 0, old = 0;
    for (; i > 0; i -= i & -i) {
        value += now[i];
        old += past[i];
    }
    return value * (day + 1) - old;
}

/* aim and step are 0-indexed; question j is about the days l[j] to r[j], from 1. Fills answer[0..q-1]. */
void total_wages(int n, const int* aim, const int* step, int q, const int* l, const int* r, long long* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* more = (int*)malloc(q * sizeof(int));
    tree_size = n + 1;
    high = 1;
    while (high * 2 <= tree_size) high *= 2;
    for (int i = 0; i < n + 3; i++) up_link[i] = i;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int j = 0; j < q; j++) {
        more[j] = head[r[j]];
        head[r[j]] = j;
    }
    for (int day = 1; day <= n; day++) {
        long long a = aim[day - 1], s = step[day - 1], have, seen, after = 0;
        int front = last_at_least(a + s + 1, day, &have), middle = day;
        if (a - s > 0) {
            middle = last_at_least(a - s, day, &seen);
            if (middle < day) after = seen + diff[middle + 1];
        }
        if (front > 0) {
            change(1, -s, day);
            have -= s;
        }
        if (middle > front) {
            change(front + 1, a - have - diff[front + 1], day);
            int i = front + 2;
            while (1) {
                while (up_link[i] != i) {
                    up_link[i] = up_link[up_link[i]];
                    i = up_link[i];
                }
                if (i > middle) break;
                if (diff[i] != 0) change(i, -diff[i], day);
                up_link[i] = i + 1;
            }
            if (middle < day) {
                change(middle + 1, after + s - a - diff[middle + 1], day);
                change(day + 1, -s, day);
            } else {
                change(day + 1, -a, day);
            }
        } else {
            change(front + 1, front > 0 ? 2 * s : s, day);
            change(day + 1, -s, day);
        }
        for (int j = head[day]; j >= 0; j = more[j]) answer[j] = wages(l[j], day);
    }
    free(head);
    free(more);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    static int aim[60001], step[60001], l[30001], r[30001];
    static long long answer[30001];
    for (int i = 0; i < n; i++) scanf("%d", &aim[i]);
    for (int i = 0; i < n; i++) scanf("%d", &step[i]);
    for (int j = 0; j < q; j++) scanf("%d %d", &l[j], &r[j]);
    total_wages(n, aim, step, q, l, r, answer);
    for (int j = 0; j < q; j++) printf("%lld\n", answer[j]);
    return 0;
}
