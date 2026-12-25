#include <bits/stdc++.h>
using namespace std;

// Return the fewest drops that always find the breaking floor.
int fewestDrops(int k, int n) {
    if (k == 1) return n;
    vector<long long> reach(k + 1, 0);
    int drops = 0;
    while (reach[k] < n) {
        drops++;
        for (int e = k; e >= 1; e--) {
            reach[e] += reach[e - 1] + 1;  // viz: grow
        }
    }
    return drops;
}

int main() {
    int k, n;
    cin >> k >> n;
    cout << fewestDrops(k, n) << '\n';
    return 0;
}
