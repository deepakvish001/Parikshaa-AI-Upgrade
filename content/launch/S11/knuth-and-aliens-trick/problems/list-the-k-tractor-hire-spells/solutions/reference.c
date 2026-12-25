#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long prefixv[50005], bestv[50005], basev[50005];
static int camev[50005], windowv[50005];
static int fewv[50005][2], manyv[50005][2], donef[50005], donem[50005];
static char busyv[50005];

int make_plan(int n, int lo, int hi, long long fee, int tie, int out[][2]) {
    long long big = 1 << 17;
    long long cost = fee * big + tie;
    int head = 0, tail = 0;
    bestv[0] = 0;
    basev[0] = 0;
    for (int i = 1; i <= n; i++) {
        int j = i - lo;
        camev[i] = -1;
        if (j >= 0) {
            while (tail > head && basev[windowv[tail - 1]] <= basev[j]) tail--;
            windowv[tail++] = j;
        }
        long long score = bestv[i - 1];
        if (tail > head && windowv[head] < i - hi) head++;
        if (tail > head) {
            long long take = basev[windowv[head]] + prefixv[i] * big - cost;
            if (take > score) {
                score = take;
                camev[i] = windowv[head];
            }
        }
        bestv[i] = score;
        basev[i] = score - prefixv[i] * big;
    }
    int count = 0;
    for (int i = n; i > 0;) {
        if (camev[i] < 0) i--;
        else {
            count++;
            i = camev[i];
        }
    }
    int at = count;
    for (int i = n; i > 0;) {
        if (camev[i] < 0) i--;
        else {
            at--;
            out[at][0] = camev[i];
            out[at][1] = i;
            i = camev[i];
        }
    }
    return count;
}

static void join_plans(int t, int x, int a, int out[][2]) {
    for (int i = 0; i < t; i++) {
        out[i][0] = manyv[i][0];
        out[i][1] = manyv[i][1];
    }
    for (int i = x; i < a; i++) {
        out[t + i - x][0] = fewv[i][0];
        out[t + i - x][1] = fewv[i][1];
    }
}

void splice_plans(int n, int k, int a, int b, int out[][2]) {
    int extra = k - a;
    if (extra == 0) {
        join_plans(0, 0, a, out);
        return;
    }
    if (b == k) {
        join_plans(b, a, a, out);
        return;
    }
    for (int i = 0; i < a; i++) {
        int t = i + extra;
        if (t < b && fewv[i][0] <= manyv[t][0] && manyv[t][1] <= fewv[i][1]) {
            join_plans(t + 1, i + 1, a, out);
            out[t][1] = fewv[i][1];
            return;
        }
    }
    for (int v = 0; v <= n; v++) {
        busyv[v] = 0;
        donef[v] = 0;
        donem[v] = 0;
    }
    for (int i = 0; i < a; i++) {
        donef[fewv[i][1]]++;
        for (int d = fewv[i][0] + 1; d < fewv[i][1]; d++) busyv[d] = 1;
    }
    for (int i = 0; i < b; i++) {
        donem[manyv[i][1]]++;
        for (int d = manyv[i][0] + 1; d < manyv[i][1]; d++) busyv[d] = 1;
    }
    int x = 0, y = 0;
    for (int v = 0; v <= n; v++) {
        x += donef[v];
        y += donem[v];
        if (!busyv[v] && y - x == extra) {
            join_plans(y, x, a, out);
            return;
        }
    }
}

/* a is indexed from 0. Writes k spells (days from 1) and the total; returns the number of spells,
   or 0 with total -1 if k spells do not fit. */
int hire_spells(int n, int k, int lo, int hi, const int* a, long long* total, int spells[][2]) {
    if ((long long)k * lo > n) {
        *total = -1;
        return 0;
    }
    prefixv[0] = 0;
    for (int i = 0; i < n; i++) prefixv[i + 1] = prefixv[i] + a[i];
    long long low = -100000000, high = 100000000;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        if (make_plan(n, lo, hi, mid, 1, fewv) <= k) high = mid;
        else low = mid + 1;
    }
    int few = make_plan(n, lo, hi, low, 1, fewv);
    int many = make_plan(n, lo, hi, low, -1, manyv);
    splice_plans(n, k, few, many, spells);
    long long sum = 0;
    for (int i = 0; i < k; i++) {
        sum += prefixv[spells[i][1]] - prefixv[spells[i][0]];
        spells[i][0]++;
    }
    *total = sum;
    return k;
}

int main(void) {
    int n, k, lo, hi;
    static int a[50005], spells[50005][2];
    if (scanf("%d %d %d %d", &n, &k, &lo, &hi) != 4) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long total;
    int count = hire_spells(n, k, lo, hi, a, &total, spells);
    printf("%lld\n", total);
    for (int i = 0; i < count; i++) printf("%d %d\n", spells[i][0], spells[i][1]);
    return 0;
}
