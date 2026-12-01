#include <bits/stdc++.h>
using namespace std;

// Wrong: keeps the difference array and the running load in int. With 4 * 10^4 groups of
// up to 10^5 passengers riding together, the load passes 2147483647 and wraps around.
int main() {
    int n, L;
    scanf("%d %d", &n, &L);
    vector<int> diff(L + 1, 0);
    for (int k = 0; k < n; k++) {
        int c, a, b;
        scanf("%d %d %d", &c, &a, &b);
        diff[a] += c;
        diff[b] -= c;
    }
    int load = 0, best = -1, first = -1, times = 0;
    for (int s = 0; s < L; s++) {
        load += diff[s];
        if (load > best) { best = load; first = s; times = 1; }
        else if (load == best) times++;
    }
    printf("%d %d %d\n", best, first, times);
    return 0;
}
