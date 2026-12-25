#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of jobs and writes the lines (boards from 1), or -1 if the boards can never be equal.
   bi, bj and bk have room for 6 * n lines. */
long long equal_boards(int n, const long long* a, int* bi, int* bj, long long* bk, int* lines) {
    long long total = 0, longest = 0, shortest = 2000000000LL;
    *lines = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];
        if (a[i] > longest) longest = a[i];
        if (a[i] < shortest) shortest = a[i];
    }
    if (n == 1) return 0;
    if (n % 3 == 0 && total % 3) return -1;
    long long low = longest, high = longest + 4000000000LL;
    while (low < high) {
        long long T = (low + high) / 2, D = n * T - total, over = 0;
        for (int i = 0; i < n; i++)
            if (3 * (T - a[i]) > D) over += 3 * (T - a[i]) - D;
        if (2 * D >= 3 * (T - shortest) && over <= D) high = T;
        else low = T + 1;
    }
    long long T = low, m = 0;
    long long* d = (long long*)malloc(n * sizeof(long long));
    long long* big = (long long*)malloc(n * sizeof(long long));
    long long* small = (long long*)malloc(n * sizeof(long long));
    while (1) {
        long long D = n * T - total, odd = 0, over = 0;
        m = D / 3;
        for (int i = 0; i < n; i++) {
            d[i] = T - a[i];
            odd += d[i] % 2;
            if (d[i] > m) over += d[i] - m;
        }
        if (D % 3 == 0 && (T - shortest + 1) / 2 <= m && odd <= m && over <= m) break;
        T++;
    }
    long long rest = m;
    for (int i = 0; i < n; i++) {
        big[i] = d[i] > m ? d[i] - m : 0;
        rest -= big[i];
    }
    for (int i = 0; i < n; i++) {
        long long more = d[i] / 2 - big[i];
        if (rest < more) more = rest;
        big[i] += more;
        rest -= more;
        small[i] = d[i] - 2 * big[i];
    }
    int* pu = (int*)malloc(3 * n * sizeof(int));
    int* pv = (int*)malloc(3 * n * sizeof(int));
    long long* pc = (long long*)malloc(3 * n * sizeof(long long));
    int count = 0, i = 0, j = n - 1, bad = -1;
    long long done = 0, need = 0;
    while (done < m) {
        if (small[i] == 0) i++;
        else if (big[j] == 0) j--;
        else {
            long long k = small[i] < big[j] ? small[i] : big[j];
            pu[count] = i;
            pv[count] = j;
            pc[count] = k;
            count++;
            if (i == j) {
                bad = i;
                need = k;
            }
            small[i] -= k;
            big[j] -= k;
            done += k;
        }
    }
    int out = 0;
    for (int s = 0; s < count; s++) {
        int u = pu[s], v = pv[s];
        long long c = pc[s];
        if (u == v) continue;
        if (need && u != bad && v != bad) {
            long long k = c < need ? c : need;
            bi[out] = bad + 1;
            bj[out] = v + 1;
            bk[out++] = k;
            bi[out] = u + 1;
            bj[out] = bad + 1;
            bk[out++] = k;
            c -= k;
            need -= k;
        }
        if (c) {
            bi[out] = u + 1;
            bj[out] = v + 1;
            bk[out++] = c;
        }
    }
    *lines = out;
    free(d);
    free(big);
    free(small);
    free(pu);
    free(pv);
    free(pc);
    return m;
}

int main(void) {
    int cases;
    if (scanf("%d", &cases) != 1) return 0;
    while (cases--) {
        int n, lines = 0;
        if (scanf("%d", &n) != 1) return 0;
        long long* a = (long long*)malloc(n * sizeof(long long));
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        int* bi = (int*)malloc(6 * n * sizeof(int));
        int* bj = (int*)malloc(6 * n * sizeof(int));
        long long* bk = (long long*)malloc(6 * n * sizeof(long long));
        long long m = equal_boards(n, a, bi, bj, bk, &lines);
        if (m < 0) {
            puts("-1");
        } else {
            printf("%lld %d\n", m, lines);
            for (int i = 0; i < lines; i++) printf("%d %d %lld\n", bi[i], bj[i], bk[i]);
        }
        free(a);
        free(bi);
        free(bj);
        free(bk);
    }
    return 0;
}
