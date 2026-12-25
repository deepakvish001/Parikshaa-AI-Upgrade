#include <bits/stdc++.h>
using namespace std;

// left[i] and right[i] are the next stations of station i, 0 for none. Return the number of close pairs.
long long leafPairs(int n, int d, const vector<int>& left, const vector<int>& right) {
    vector<array<int, 11>> far(n + 1, array<int, 11>{});
    long long pairs = 0;
    for (int node = n; node >= 1; node--) {
        if (!left[node] && !right[node]) {
            far[node][0] = 1;  // viz: halt
            continue;
        }
        const array<int, 11>& one = far[left[node]];
        const array<int, 11>& two = far[right[node]];
        for (int k = 0; k + 1 < d; k++) far[node][k + 1] = one[k] + two[k];
        long long found = 0;
        for (int a = 0; a + 1 < d; a++)
            for (int b = 0; a + b + 2 <= d; b++) found += (long long)one[a] * two[b];
        pairs += found;  // viz: join
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    cout << leafPairs(n, d, left, right) << '\n';
    return 0;
}
