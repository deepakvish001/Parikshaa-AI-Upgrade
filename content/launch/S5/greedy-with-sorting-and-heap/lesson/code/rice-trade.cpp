#include <bits/stdc++.h>
using namespace std;

// A trader sees the price of one bag of rice each day. Each day he may buy 1 bag,
// sell 1 bag he holds, or do nothing. Find the largest profit.
// Regret greedy with a min-heap: sell today against the cheapest price in the heap,
// and push today's price twice. One copy is a ticket to undo today's sale later.
unsigned long long seed = 5;
int rnd(int lo, int hi) {
    seed = (seed * 1103515245ULL + 12345ULL) % 2147483648ULL;
    return lo + (int)(seed % (unsigned long long)(hi - lo + 1));
}

long long greedyProfit(const vector<int>& price) {
    priority_queue<int, vector<int>, greater<int>> h;
    long long profit = 0;
    for (int p : price) {
        if (!h.empty() && h.top() < p) {
            profit += p - h.top();
            h.pop();
            h.push(p);  // the undo ticket
        }
        h.push(p);  // a chance to buy today
    }
    return profit;
}

// Brute force: dp[k] = the most cash while holding k bags.
long long bruteProfit(const vector<int>& price) {
    int n = price.size();
    const long long NEG = LLONG_MIN / 4;
    vector<long long> dp(n + 2, NEG);
    dp[0] = 0;
    for (int p : price) {
        vector<long long> nd = dp;
        for (int k = 0; k <= n; k++) {
            if (dp[k] == NEG) continue;
            nd[k + 1] = max(nd[k + 1], dp[k] - p);
            if (k > 0) nd[k - 1] = max(nd[k - 1], dp[k] + p);
        }
        dp = nd;
    }
    return dp[0];
}

int main() {
    vector<int> price = {3, 5, 9, 4, 6, 2, 8, 7};
    // Each heap entry is 2 * price + kind: kind 0 = undo that day's sale, kind 1 = buy on that day.
    // On a tie, the undo ticket comes out first.
    priority_queue<int, vector<int>, greater<int>> h;
    long long profit = 0;
    for (int day = 0; day < (int)price.size(); day++) {
        int p = price[day];
        cout << "day " << day + 1 << ", price " << p << ": ";
        if (!h.empty() && h.top() / 2 < p) {
            int q = h.top() / 2, kind = h.top() % 2;
            h.pop();
            profit += p - q;
            if (kind == 1) cout << "buy at " << q << ", sell now";
            else cout << "undo the sale at " << q << ", sell now";
            cout << " (+" << p - q << "), profit " << profit << "\n";
            h.push(2 * p);
        } else {
            cout << "no sale\n";
        }
        h.push(2 * p + 1);
    }
    cout << "largest profit: " << profit << "\n";

    int tests = 2000, same = 0;
    for (int k = 0; k < tests; k++) {
        int n = rnd(1, 12);
        vector<int> r(n);
        for (int& x : r) x = rnd(1, 20);
        if (greedyProfit(r) == bruteProfit(r)) same++;
    }
    cout << "random tests: " << same << " of " << tests << " match brute force\n";
}
