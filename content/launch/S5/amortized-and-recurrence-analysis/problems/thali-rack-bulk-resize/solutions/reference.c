#include <stdio.h>

/* The rack: cap slots, size thalis on it, copies = thalis moved so far. */
long long cap = 1, size = 0, copies = 0;

/* k thalis arrive one by one; one loop round per doubling. */
void add_thalis(long long k) {
    while (k > 0) {
        if (size == cap) {
            copies += size;
            cap *= 2;
        }
        long long take = cap - size < k ? cap - size : k;
        size += take;
        k -= take;
    }
}

/* k thalis leave one by one; one loop round per halving. */
void remove_thalis(long long k) {
    while (k > 0) {
        if (cap == 1) {
            size -= k;
            k = 0;
            break;
        }
        long long low = cap / 4;
        long long need = size - low;
        if (k < need) {
            size -= k;
            k = 0;
        } else {
            size = low;
            k -= need;
            copies += size;
            cap /= 2;
        }
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        char op[4];
        long long k;
        if (scanf("%3s %lld", op, &k) != 2) return 0;
        if (op[0] == '+') add_thalis(k);
        else remove_thalis(k);
    }
    printf("%lld %lld\n", copies, cap);
    return 0;
}
