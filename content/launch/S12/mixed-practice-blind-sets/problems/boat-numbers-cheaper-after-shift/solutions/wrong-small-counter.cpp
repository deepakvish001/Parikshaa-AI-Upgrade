#include <bits/stdc++.h>
using namespace std;

static int priceOf(const vector<int>& cost, long long value) {
    int total = 0;
    while (value) { total += cost[value % 10]; value /= 10; }
    return total;
}

static long long upTo(const vector<int>& cost, long long limit, long long k) {
    static long long dp[2][2][343], after[2][2][343];
    memset(dp, 0, sizeof dp);
    dp[0][1][171] = 1;
    long long found = 0;
    while (limit) {
        int top = limit % 10, add = k % 10;
        limit /= 10;
        k /= 10;
        memset(after, 0, sizeof after);
        for (int carry = 0; carry < 2; carry++)
            for (int fits = 0; fits < 2; fits++)  // viz: state
                for (int digit = 0; digit < 10; digit++) {
                    int total = digit + add + carry;
                    int over = total >= 10;
                    int still = digit < top || (digit == top && fits);
                    int delta = cost[total - 10 * over] - cost[digit];
                    bool endsHere = digit > 0 && (limit > 0 || still);
                    int tail = endsHere ? priceOf(cost, k + over) : 0;
                    for (int diff = 0; diff < 343; diff++) {
                        long long ways = dp[carry][fits][diff];
                        if (!ways) continue;
                        after[over][still][diff + delta] += ways;
                        if (endsHere && diff + delta + tail < 171) found += ways;
                    }
                }
        memcpy(dp, after, sizeof dp);
    }
    return found;
}

// cost[d] is the price of digit d. Count x in lo..hi with price(x + k) < price(x).
long long cheaperBoats(const vector<int>& cost, long long lo, long long hi, long long k) {
    return (int)(upTo(cost, hi, k) - upTo(cost, lo - 1, k));
}

int main() {
    vector<int> cost(10);
    for (int& v : cost) cin >> v;
    long long lo, hi, k;
    cin >> lo >> hi >> k;
    cout << cheaperBoats(cost, lo, hi, k) << '\n';
    return 0;
}
