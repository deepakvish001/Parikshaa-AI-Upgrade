#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size, mx[1 << 19], cnt[1 << 19];

static void put(int p, int value) {
    int i = size + p;
    mx[i] = value;
    cnt[i] = value ? 1 : 0;
    for (i /= 2; i; i /= 2) {
        mx[i] = mx[2 * i] > mx[2 * i + 1] ? mx[2 * i] : mx[2 * i + 1];
        cnt[i] = cnt[2 * i] + cnt[2 * i + 1];
    }
}
/* Event i is kind[i] with value[i]. For the k-th 'R' event write cab[k] (-1 if none) and ahead[k]. Return the number of 'R' events. */
int dispatch(int n, const int* seats, int q, const char* kind, const int* value, int* cab, int* ahead) {
    size = 1;
    while (size < n + q) size *= 2;
    int* place = (int*)malloc((n + q + 1) * sizeof(int));
    int* who = (int*)malloc(size * sizeof(int));
    for (int i = 0; i <= n + q; i++) place[i] = -1;
    int used = 0, number = 0, k = 0;
    for (int i = 0; i < n; i++) {
        place[++number] = used;
        who[used] = number;
        put(used++, seats[i]);
    }
    for (int e = 0; e < q; e++) {
        int x = value[e];
        if (kind[e] == 'J') {
            place[++number] = used;
            who[used] = number;
            put(used++, x);
        } else if (kind[e] == 'L') {
            if (x <= number && place[x] >= 0) {
                put(place[x], 0);
                place[x] = -1;
            }
        } else if (mx[1] < x) {
            cab[k] = -1;
            ahead[k++] = 0;
        } else {
            int i = 1, before = 0;
            while (i < size) {
                i *= 2;
                if (mx[i] < x) { before += cnt[i]; i++; }
            }
            int p = i - size, c = who[p], s = mx[i];
            cab[k] = c;
            ahead[k++] = before;
            put(p, 0);
            place[c] = used;
            who[used] = c;
            put(used++, s);
        }
    }
    free(place);
    free(who);
    return k;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* seats = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &seats[i]);
    char* kind = (char*)malloc(q);
    int* value = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf(" %c %d", &kind[i], &value[i]);
    int* cab = (int*)malloc(q * sizeof(int));
    int* ahead = (int*)malloc(q * sizeof(int));
    int k = dispatch(n, seats, q, kind, value, cab, ahead);
    for (int i = 0; i < k; i++) {
        if (cab[i] < 0) printf("-1\n");
        else printf("%d %d\n", cab[i], ahead[i]);
    }
    return 0;
}
