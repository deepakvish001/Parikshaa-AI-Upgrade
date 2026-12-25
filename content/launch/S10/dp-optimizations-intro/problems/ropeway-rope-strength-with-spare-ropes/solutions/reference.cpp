#include <bits/stdc++.h>
using namespace std;

// Levels 1..n, k ropes, a hours when a rope holds, b hours when it snaps. Return the hours that are always enough.
int quickestTest(int n, int k, int a, int b) {
    int need = n + 1;
    int longest = max(a, b);
    int size = longest + 1;
    vector<vector<int>> seen(k + 1, vector<int>(size, 1));
    int t = 0;
    while (seen[k][t % size] < need) {
        t++;
        int now = t % size;
        for (int c = 1; c <= k; c++) {
            int total = 1;
            if (t >= longest) total = min(need, seen[c][(t - a) % size] + seen[c - 1][(t - b) % size]);
            seen[c][now] = total;  // viz: count
        }
    }
    return t;
}

int main() {
    int n, k, a, b;
    cin >> n >> k >> a >> b;
    cout << quickestTest(n, k, a, b) << '\n';
    return 0;
}
