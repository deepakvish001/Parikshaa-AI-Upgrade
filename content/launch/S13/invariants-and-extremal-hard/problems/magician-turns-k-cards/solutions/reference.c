#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* p, const void* q) {
    return *(const int*)p - *(const int*)q;
}

/* which parities (bit 0: even, bit 1: odd) of d have b[i] = a[(i + d) % n]; a is read backwards if back is 1 */
static int turns(const int* a, const int* b, int n, int back) {
    int mask = 0;
    int* fail = (int*)calloc(n, sizeof(int));
    for (int i = 1, k = 0; i < n; i++) {
        while (k && b[i] != b[k]) k = fail[k - 1];
        if (b[i] == b[k]) k++;
        fail[i] = k;
    }
    for (int i = 0, k = 0; i < 2 * n - 1; i++) {
        int v = back ? a[n - 1 - i % n] : a[i % n];
        while (k && (k == n || v != b[k])) k = fail[k - 1];
        if (v == b[k]) k++;
        if (k == n) mask |= 1 << (i - n + 1) % 2;
    }
    free(fail);
    return mask;
}

/* 0 if the cards differ, else which parities of swaps turn a into b (bits 0 and 1); 3 if two cards are equal */
static int parities(const int* a, const int* b, int n) {
    static int place[100001];
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    char* seen = (char*)calloc(n, 1);
    memcpy(x, a, n * sizeof(int));
    memcpy(y, b, n * sizeof(int));
    qsort(x, n, sizeof(int), by_value);
    qsort(y, n, sizeof(int), by_value);
    int answer = 1, odd = 0;
    for (int i = 1; i < n; i++)
        if (x[i] == x[i - 1]) answer = 3;
    if (memcmp(x, y, n * sizeof(int)) != 0) answer = 0;
    if (answer == 1) {
        for (int i = 0; i < n; i++) place[a[i]] = i;
        for (int start = 0; start < n; start++) {
            int i = start, length = 0;
            while (!seen[i]) {
                seen[i] = 1;
                i = place[b[i]];
                length++;
            }
            if (length) odd ^= (length - 1) % 2;
        }
        answer = 1 << odd;
    }
    free(x);
    free(y);
    free(seen);
    return answer;
}

/* Returns 1 if row a can become row b by reversing windows of exactly k cards, else 0. */
int can_reach(int n, int k, const int* a, const int* b) {
    if (memcmp(a, b, n * sizeof(int)) == 0) return 1;
    if (n == k) {
        for (int i = 0; i < n; i++)
            if (b[i] != a[n - 1 - i]) return 0;
        return 1;
    }
    if (n == k + 1) {
        int straight = turns(a, b, n, 0), mirror = turns(a, b, n, 1);
        if (n % 2 == 1) return straight || mirror;
        return (straight & 1) || (mirror & 2);
    }
    if (k % 2 == 0) {
        int all = parities(a, b, n);
        return all != 0 && (k % 4 == 2 || (all & 1));
    }
    int m = n / 2, m1 = n - m;
    int* part = (int*)malloc(2 * n * sizeof(int));
    int *a1 = part, *b1 = part + m1, *a2 = part + 2 * m1, *b2 = part + 2 * m1 + m;
    for (int i = 0; i < n; i++) {
        (i % 2 ? a2 : a1)[i / 2] = a[i];
        (i % 2 ? b2 : b1)[i / 2] = b[i];
    }
    int first = parities(a1, b1, m1), second = parities(a2, b2, m), answer;
    if (!first || !second) {
        answer = 0;
    } else if (n == k + 2) {
        int allowed = 0, straight = turns(a2, b2, m, 0), mirror = turns(a2, b2, m, 1);
        for (int d = 0; d < 2; d++) {
            if (straight >> d & 1) allowed |= 1 << d * (m - 1) % 2;
            if (mirror >> d & 1) allowed |= 1 << ((m - 1) / 2 + d * (m - 1)) % 2;
        }
        answer = (first & allowed) != 0;
    } else if (k % 4 == 3) {
        answer = 1;
    } else if (k % 8 == 1) {
        answer = (first & 1) && (second & 1);
    } else {
        answer = (first & second) != 0;
    }
    free(part);
    return answer;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        if (scanf("%d %d", &n, &k) != 2) return 0;
        int* a = (int*)malloc(n * sizeof(int));
        int* b = (int*)malloc(n * sizeof(int));
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        for (int i = 0; i < n; i++) scanf("%d", &b[i]);
        puts(can_reach(n, k, a, b) ? "YES" : "NO");
        free(a);
        free(b);
    }
    return 0;
}
