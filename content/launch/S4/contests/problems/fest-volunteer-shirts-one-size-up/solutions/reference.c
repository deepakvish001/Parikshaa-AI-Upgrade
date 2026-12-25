#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] volunteers and b[i] shirts of size i + 1. Return the most who get a shirt. */
long long most_dressed(int k, const int* a, const int* b) {
    long long total = 0;
    int waiting = 0;
    for (int i = 0; i < k; i++) {
        int older = waiting < b[i] ? waiting : b[i];
        int own = a[i] < b[i] - older ? a[i] : b[i] - older;
        total += older + own;
        waiting = a[i] - own;
    }
    return total;
}

static int people[100005], shirts[100005];

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    for (int i = 0; i < k; i++) scanf("%d", &people[i]);
    for (int i = 0; i < k; i++) scanf("%d", &shirts[i]);
    printf("%lld\n", most_dressed(k, people, shirts));
    return 0;
}
