#include <cstdio>
#include <vector>

int main() {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    std::vector<int> left(n), edition(n);
    for (int i = 0; i < n; i++) scanf("%d %d", &left[i], &edition[i]);
    int front = 0;
    while (q--) {
        long long x;
        scanf("%lld", &x);
        int need = (int)x;  // a request may not fit in int
        while (front < n && left[front] < need) need -= left[front++];
        if (front == n) {
            puts("-1");
            continue;
        }
        left[front] -= need;
        printf("%d\n", edition[front]);
    }
}
