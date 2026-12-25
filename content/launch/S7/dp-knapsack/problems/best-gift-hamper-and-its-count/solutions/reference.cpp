#include <bits/stdc++.h>
using namespace std;

pair<int, int> bestHampers(int n, int B, const vector<int>& price, const vector<int>& charm) {
    const int MOD = 1000000007;
    vector<int> best(B + 1, 0), ways(B + 1, 1);
    for (int i = 0; i < n; i++) {
        for (int money = B; money >= price[i]; money--) {
            int got = best[money - price[i]] + charm[i];
            if (got > best[money]) {
                best[money] = got;
                ways[money] = ways[money - price[i]];
            } else if (got == best[money]) {
                ways[money] = (ways[money] + ways[money - price[i]]) % MOD;
            }
        }
        int now = best[B];  // viz: item
        (void)now;
    }
    return {best[B], ways[B]};
}

int main() {
    int n, B;
    cin >> n >> B;
    vector<int> price(n), charm(n);
    for (int i = 0; i < n; i++) cin >> price[i] >> charm[i];
    auto [top, count_] = bestHampers(n, B, price, charm);
    cout << top << ' ' << count_ << '\n';
    return 0;
}
