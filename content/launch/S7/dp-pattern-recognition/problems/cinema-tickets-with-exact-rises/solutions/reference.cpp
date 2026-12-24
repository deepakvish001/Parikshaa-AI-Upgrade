#include <bits/stdc++.h>
using namespace std;

static long long ways[19][10][20];
static long long upto(long long x, int k) {
    if (x == 0) return 0;
    string s = to_string(x);
    int n = s.size();
    long long total = 0;
    for (int len = 1; len < n; len++)
        for (int first = 1; first < 10; first++) total += ways[len - 1][first][k];
    int used = 0, prevd = 10;
    for (int i = 0; i < n; i++) {
        int cur = s[i] - '0';
        for (int d = i == 0 ? 1 : 0; d < cur; d++) {
            int need = k - used - (d > prevd);
            if (need >= 0) total += ways[n - 1 - i][d][need];
        }
        used += cur > prevd;  // viz: place
        prevd = cur;
    }
    return total + (used == k);
}
long long countTickets(long long a, long long b, int k) {
    for (int last = 0; last < 10; last++) ways[0][last][0] = 1;
    for (int len = 1; len < 19; len++)
        for (int last = 0; last < 10; last++)
            for (int need = 0; need < 19; need++) {
                long long sum = 0;
                for (int d = 0; d < 10; d++)
                    if (need - (d > last) >= 0) sum += ways[len - 1][d][need - (d > last)];
                ways[len][last][need] = sum;
            }
    return upto(b, k) - upto(a - 1, k);
}

int main() {
    long long a, b;
    int k;
    cin >> a >> b >> k;
    cout << countTickets(a, b, k) << '\n';
    return 0;
}
