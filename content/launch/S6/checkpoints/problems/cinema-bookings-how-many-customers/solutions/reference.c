#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent_[400001], total_[400001];
static int find_root(int x) {
    while (parent_[x] != x) {
        parent_[x] = parent_[parent_[x]];
        x = parent_[x];
    }
    return x;
}
/* booking i has phone p[i] and card c[i]. Returns the customers and writes the most bookings. */
int count_customers(int n, const int* p, const int* c, int* most) {
    const int SHIFT = 200000;
    for (int i = 0; i <= 2 * SHIFT; i++) parent_[i] = i;
    for (int i = 0; i < n; i++) {
        int a = find_root(p[i]), b = find_root(SHIFT + c[i]);
        if (a != b) parent_[a] = b;
    }
    int people = 0;
    *most = 0;
    for (int i = 0; i < n; i++) {
        int root = find_root(p[i]);
        if (total_[root] == 0) people++;
        total_[root]++;
        if (total_[root] > *most) *most = total_[root];
    }
    return people;
}

int main(void) {
    static int p[50005], c[50005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &p[i], &c[i]);
    int most;
    int people = count_customers(n, p, c, &most);
    printf("%d %d\n", people, most);
    return 0;
}
