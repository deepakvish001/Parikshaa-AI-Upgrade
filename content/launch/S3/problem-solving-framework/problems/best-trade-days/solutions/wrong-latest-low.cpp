#include <bits/stdc++.h>
using namespace std;

// Bug: moves the running minimum with <= instead of <, so on equal prices it remembers
// the LATEST cheap day. The profit is right, but on sample 3 (5 5 8 2 5) it buys on day 2
// instead of day 1 and prints 3 2 3 instead of 3 1 3.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> price(n + 1);
    for (int i = 1; i <= n; i++) cin >> price[i];
    long long low = price[1], best = 0;
    int low_day = 1, buy = 0, sell = 0;
    for (int day = 1; day <= n; day++) {
        long long p = price[day];
        if (p - low > best) {
            best = p - low;
            buy = low_day;
            sell = day;
        }
        if (p <= low) {
            low = p;
            low_day = day;
        }
    }
    cout << best << " " << buy << " " << sell << "\n";
    return 0;
}
