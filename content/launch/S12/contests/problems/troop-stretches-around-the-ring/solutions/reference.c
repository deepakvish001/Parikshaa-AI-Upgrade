#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int n_seats, edges;
static int *troop, *head, *size_, *nxt, *prv;

static void move_to(int x, int t) {
    int n = n_seats;
    int old = troop[x], left = (x + n - 1) % n, right = (x + 1) % n;
    if (n > 1) edges -= (troop[left] != old) + (troop[right] != old);
    if (prv[x] >= 0) nxt[prv[x]] = nxt[x];
    else head[old] = nxt[x];
    if (nxt[x] >= 0) prv[nxt[x]] = prv[x];
    size_[old]--;
    troop[x] = t;
    prv[x] = -1;
    nxt[x] = head[t];
    if (head[t] >= 0) prv[head[t]] = x;
    head[t] = x;
    size_[t]++;
    if (n > 1) edges += (troop[left] != t) + (troop[right] != t);
}
/* Event i is (kind[i], a[i], b[i]). Writes the answer after each event into out. */
void count_stretches(int n, int q, const int* kind, const int* a, const int* b, int* out) {
    int ids = n + q;
    n_seats = n;
    troop = (int*)malloc(n * sizeof(int));
    head = (int*)malloc(ids * sizeof(int));
    size_ = (int*)calloc(ids, sizeof(int));
    nxt = (int*)malloc(n * sizeof(int));
    prv = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < ids; i++) head[i] = -1;
    for (int i = 0; i < n; i++) {
        troop[i] = head[i] = i;
        size_[i] = 1;
        nxt[i] = prv[i] = -1;
    }
    edges = n > 1 ? n : 0;
    int fresh = n;
    for (int i = 0; i < q; i++) {
        int x = troop[a[i] - 1];
        if (kind[i] == 1) {
            int y = troop[b[i] - 1];
            if (x != y) {
                if (size_[x] < size_[y]) {
                    int s = x;
                    x = y;
                    y = s;
                }
                while (head[y] >= 0) move_to(head[y], x);
            }
        } else if (size_[x] > 1) {
            move_to(a[i] - 1, fresh++);
        }
        out[i] = edges > 1 ? edges : 1;
    }
    free(troop);
    free(head);
    free(size_);
    free(nxt);
    free(prv);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* kind = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)calloc(q, sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &kind[i], &a[i]);
        if (kind[i] == 1) scanf("%d", &b[i]);
    }
    count_stretches(n, q, kind, a, b, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    free(kind);
    free(a);
    free(b);
    free(out);
    return 0;
}
