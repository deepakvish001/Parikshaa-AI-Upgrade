#include <bits/stdc++.h>
using namespace std;

// h: the panel heights. Return the number of good orders modulo 998244353.
int countRows(int n, int K, vector<int> h) {
    const long long M = 998244353;
    sort(h.rbegin(), h.rend());
    int top = accumulate(h.begin(), h.end(), 0);
    vector<vector<long long>> ways(n + 2, vector<long long>(top + 1, 0)), fresh = ways;
    ways[0][0] = 1;
    for (int i = 0; i < n; i++) {
        int x = h[i];
        for (auto& row : fresh) fill(row.begin(), row.end(), 0);
        for (int j = 0; j <= min(i, n - i + 1); j++)
            for (int s = 0; s <= top; s++) {
                long long v = ways[j][s];
                if (!v) continue;
                fresh[j + 1][s] = (fresh[j + 1][s] + v * (j + 1)) % M;  // viz: put
                if (j >= 1 && s + x <= top) fresh[j][s + x] = (fresh[j][s + x] + (int)((unsigned)v * 2u * j)) % M;
                if (j >= 2 && s + 2 * x <= top) fresh[j - 1][s + 2 * x] = (fresh[j - 1][s + 2 * x] + v * (j - 1)) % M;
            }
        swap(ways, fresh);
    }
    long long answer = 0;
    for (int s = K; s <= top; s++) answer = (answer + ways[1][s]) % M;
    return answer;
}

int main() {
    int n, K;
    cin >> n >> K;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << countRows(n, K, h) << '\n';
    return 0;
}
