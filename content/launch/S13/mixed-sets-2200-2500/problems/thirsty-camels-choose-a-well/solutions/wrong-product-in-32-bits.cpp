#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

static long long choose[205][205];

long long atMost(int n, int m, int limit, const vector<int>& k, const vector<int>& know) {
    if (limit < 0) return 0;
    vector<long long> ways(n + 1, 0);
    ways[0] = 1;
    int room = limit;
    for (int v = m - 1; v >= 0; v--) {
        room += k[v];  // viz: well
        vector<long long> after(n + 1, 0);
        int top = min(room, know[v]);
        for (int j = 0; j <= top; j++) {
            if (ways[j] == 0) continue;
            for (int x = 0; j + x <= top; x++) {
                after[j + x] = (after[j + x] + (int)((unsigned)ways[j] * (unsigned)choose[know[v] - j][x])) % MOD;
            }
        }
        ways = after;
    }
    return ways[n];
}

// k has m entries, c has n entries.
long long countChoices(int n, int m, int r, const vector<int>& k, const vector<int>& c) {
    for (int i = 0; i <= n; i++) {
        choose[i][0] = 1;
        for (int j = 1; j <= i; j++) choose[i][j] = (choose[i - 1][j - 1] + choose[i - 1][j]) % MOD;
    }
    vector<int> know(m, 0);
    for (int x : c)
        for (int v = 0; v < x; v++) know[v]++;
    long long answer = atMost(n, m, r, k, know) - atMost(n, m, r - 1, k, know);
    return answer < 0 ? answer + MOD : answer;
}

int main() {
    int n, m, r;
    cin >> n >> m >> r;
    vector<int> k(m), c(n);
    for (int& x : k) cin >> x;
    for (int& x : c) cin >> x;
    cout << countChoices(n, m, r, k, c) << '\n';
    return 0;
}
