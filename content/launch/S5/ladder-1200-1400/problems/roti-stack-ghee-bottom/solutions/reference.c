#include <stdio.h>
#include <stdlib.h>

/* val[i]: ghee the roti at height i got when it was put down (0 is the bottom).
   add[i]: ghee still owed to every roti at heights 0..i (a lazy note, passed down on serve). */
typedef struct {
    long long *val, *add;
    int size;
} RotiPlate;

/* c rotis with x grams each go on top. */
void plate_push(RotiPlate *p, long long x, int c) {
    for (int j = 0; j < c; j++) {
        p->val[p->size] = x;
        p->add[p->size] = 0;
        p->size++;
    }
}

/* The bottom min(k, size) rotis get v more: one note at the highest of them. */
void plate_pour(RotiPlate *p, long long k, long long v) {
    long long idx = (k < p->size ? k : p->size) - 1;
    if (idx >= 0) p->add[idx] += v;
}

long long plate_serve(RotiPlate *p) {
    if (p->size == 0) return -1;
    int t = p->size - 1;
    long long ans = p->val[t] + p->add[t];
    if (t > 0) p->add[t - 1] += p->add[t]; /* the note also covers every roti below */
    p->add[t] = 0;
    p->size--;
    return ans;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    RotiPlate plate;
    plate.val = malloc((100LL * q + 1) * sizeof(long long));
    plate.add = malloc((100LL * q + 1) * sizeof(long long));
    plate.size = 0;
    for (int i = 0; i < q; i++) {
        int op;
        scanf("%d", &op);
        if (op == 1) {
            long long x;
            int c;
            scanf("%lld %d", &x, &c);
            plate_push(&plate, x, c);
        } else if (op == 2) {
            printf("%lld\n", plate_serve(&plate));
        } else {
            long long k, v;
            scanf("%lld %lld", &k, &v);
            plate_pour(&plate, k, v);
        }
    }
    return 0;
}
