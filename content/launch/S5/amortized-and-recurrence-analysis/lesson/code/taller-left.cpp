#include <bits/stdc++.h>
using namespace std;

// For each building, find the nearest taller building on its left (a monotonic stack).
// One step can pop many indices, but each index is pushed once and popped at most once.
int main() {
    vector<int> h = {6, 2, 3, 1, 4, 8, 5, 7, 2, 9};
    int n = h.size();
    vector<int> st;                  // indices, heights strictly falling from bottom to top
    long long pushes = 0, pops = 0;
    for (int i = 0; i < n; i++) {
        int popsNow = 0;
        while (!st.empty() && h[st.back()] <= h[i]) { st.pop_back(); pops++; popsNow++; }
        int left = st.empty() ? -1 : st.back();
        st.push_back(i); pushes++;
        printf("i=%d h=%d taller-left=%d pops this step=%d\n", i, h[i], left, popsNow);
    }
    printf("n=%d pushes=%lld pops=%lld total=%lld (at most 2n=%d)\n", n, pushes, pops, pushes + pops, 2 * n);
    return 0;
}
