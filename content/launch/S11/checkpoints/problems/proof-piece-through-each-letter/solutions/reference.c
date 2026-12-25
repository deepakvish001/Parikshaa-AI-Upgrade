#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOST 400010
static int link_[MOST], len_[MOST], ends_[MOST], go_[MOST][27], prefix_[200005];
static int count_[200005], sorted_[MOST];
static int head_[100005], after_[100005], need_[100005], later_[100005], heap_[100005], filled = 0;

static void push_(int e) {
    int i = filled++;
    while (i > 0 && need_[heap_[(i - 1) / 2]] > need_[e]) {
        heap_[i] = heap_[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap_[i] = e;
}

static void pop_(void) {
    int e = heap_[--filled], i = 0;
    while (2 * i + 1 < filled) {
        int c = 2 * i + 1;
        if (c + 1 < filled && need_[heap_[c + 1]] < need_[heap_[c]]) c++;
        if (need_[heap_[c]] >= need_[e]) break;
        heap_[i] = heap_[c];
        i = c;
    }
    heap_[i] = e;
}

/* Writes into answer, for every position of s, the length of the shortest proof that covers it, or -1. */
void proof_lengths(const char* s, const char* t, int* answer) {
    int n = strlen(s), m = strlen(t), total = n + 1 + m;
    link_[0] = -1;
    int states = 1, last = 0;
    for (int i = 0; i < total; i++) {
        int ch = i < n ? s[i] - 'a' : i == n ? 26 : t[i - n - 1] - 'a';
        int cur = states++;
        len_[cur] = len_[last] + 1;
        ends_[cur] = 1;
        int p = last;
        while (p >= 0 && !go_[p][ch]) {
            go_[p][ch] = cur;
            p = link_[p];
        }
        if (p >= 0) {
            int q = go_[p][ch];
            if (len_[p] + 1 == len_[q]) {
                link_[cur] = q;
            } else {
                int clone = states++;
                len_[clone] = len_[p] + 1;
                link_[clone] = link_[q];
                memcpy(go_[clone], go_[q], sizeof(go_[q]));
                while (p >= 0 && go_[p][ch] == q) {
                    go_[p][ch] = clone;
                    p = link_[p];
                }
                link_[q] = clone;
                link_[cur] = clone;
            }
        }
        last = cur;
        prefix_[i] = cur;
    }
    for (int v = 0; v < states; v++) count_[len_[v] + 1]++;
    for (int l = 1; l <= total + 1; l++) count_[l] += count_[l - 1];
    for (int v = 0; v < states; v++) sorted_[count_[len_[v]]++] = v;
    for (int i = states - 1; i > 0; i--) ends_[link_[sorted_[i]]] += ends_[sorted_[i]];
    for (int i = 0; i < n; i++) head_[i] = -1;
    for (int e = 0; e < n; e++) {
        int v = prefix_[e];
        if (ends_[v] == 1) {
            need_[e] = len_[link_[v]] + 1;
            int start = e - need_[e] + 1;
            after_[e] = head_[start];
            head_[start] = e;
        }
    }
    later_[n] = 3 * n;
    for (int i = n - 1; i >= 0; i--) {
        later_[i] = later_[i + 1];
        for (int e = head_[i]; e >= 0; e = after_[e])
            if (e < later_[i]) later_[i] = e;
    }
    for (int p = 0; p < n; p++) {
        for (int e = head_[p]; e >= 0; e = after_[e]) push_(e);
        while (filled && heap_[0] < p) pop_();
        int best = filled ? need_[heap_[0]] : 3 * n;
        if (later_[p + 1] - p + 1 < best) best = later_[p + 1] - p + 1;
        answer[p] = best <= n ? best : -1;
    }
}

int main(void) {
    static char s[100005], t[100005];
    static int answer[100005];
    if (scanf("%100000s %100000s", s, t) != 2) return 0;
    proof_lengths(s, t, answer);
    int n = strlen(s);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
