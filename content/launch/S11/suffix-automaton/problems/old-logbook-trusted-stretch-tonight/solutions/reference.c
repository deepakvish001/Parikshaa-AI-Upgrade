#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nx[200005][26], link_[200005], len_[200005], cnt_[200005], good_[200005], order_[200005], bucket_[100005], best_[100005], start_[100005], table_[18][100005];
/* writes one length for each question (ql[j], qr[j]) into out[j] */
void longest_trusted(const char* s, const char* t, int k, int q_count, const int* ql, const int* qr, int* out) {
    int m = strlen(s), total = 1, last = 0;
    link_[0] = -1;
    for (int i = 0; i < m; i++) {
        int c = s[i] - 'a', cur = total++, p = last;
        len_[cur] = len_[last] + 1;
        cnt_[cur] = 1;
        while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = link_[p]; }
        if (p < 0) link_[cur] = 0;
        else {
            int q = nx[p][c];
            if (len_[q] == len_[p] + 1) link_[cur] = q;
            else {
                int clone = total++;
                memcpy(nx[clone], nx[q], sizeof(nx[q]));
                link_[clone] = link_[q];
                len_[clone] = len_[p] + 1;
                while (p >= 0 && nx[p][c] == q) { nx[p][c] = clone; p = link_[p]; }
                link_[q] = clone;
                link_[cur] = clone;
            }
        }
        last = cur;
    }
    for (int v = 0; v < total; v++) bucket_[len_[v]]++;
    for (int i = 1; i <= m; i++) bucket_[i] += bucket_[i - 1];
    for (int v = 0; v < total; v++) order_[--bucket_[len_[v]]] = v;
    for (int i = total - 1; i > 0; i--) cnt_[link_[order_[i]]] += cnt_[order_[i]];
    for (int i = 1; i < total; i++) {
        int v = order_[i];
        good_[v] = cnt_[v] >= k ? v : good_[link_[v]];
    }
    int n = strlen(t), state = 0, matched = 0;
    for (int i = 0; i < n; i++) {
        int c = t[i] - 'a';
        while (state && !nx[state][c]) { state = link_[state]; matched = len_[state]; }
        if (nx[state][c]) { state = nx[state][c]; matched++; }
        best_[i] = good_[state] == state ? matched : len_[good_[state]];
        start_[i] = i - best_[i] + 1;
        table_[0][i] = best_[i];
    }
    for (int level = 1; (1 << level) <= n; level++)
        for (int i = 0; i + (1 << level) <= n; i++) {
            int x = table_[level - 1][i], y = table_[level - 1][i + (1 << (level - 1))];
            table_[level][i] = x > y ? x : y;
        }
    for (int j = 0; j < q_count; j++) {
        int a = ql[j] - 1, r = qr[j], lo = a, hi = r;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (start_[mid] < a) lo = mid + 1;
            else hi = mid;
        }
        int answer = lo - a;
        if (lo < r) {
            int level = 31 - __builtin_clz(r - lo);
            if (table_[level][lo] > answer) answer = table_[level][lo];
            if (table_[level][r - (1 << level)] > answer) answer = table_[level][r - (1 << level)];
        }
        out[j] = answer;
    }
}

int main(void) {
    static char s[100005], t[100005];
    static int ql[40005], qr[40005], out[40005];
    int k, q;
    if (scanf("%100000s %100000s %d %d", s, t, &k, &q) != 4) return 0;
    for (int j = 0; j < q; j++) scanf("%d %d", &ql[j], &qr[j]);
    longest_trusted(s, t, k, q, ql, qr, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}
