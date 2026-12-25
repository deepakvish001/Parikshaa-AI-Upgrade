#include <bits/stdc++.h>
using namespace std;

int mostStars(int n, int B, const vector<int>& price, const vector<int>& stars) {
    int top = accumulate(stars.begin(), stars.end(), 0);
    vector<long long> low(top + 1, LLONG_MAX / 2);
    low[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int total = top; total >= stars[i]; total--)
            if (low[total - stars[i]] + price[i] < low[total]) low[total] = low[total - stars[i]] + price[i];
        long long cheapest = low[stars[i]];  // viz: item
        (void)cheapest;
    }
    int best = 0;
    for (int t = 0; t <= top; t++)
        if (low[t] <= B) best = t;
    return best;
}

int main() {
    int n, B;
    cin >> n >> B;
    vector<int> price(n), stars(n);
    for (int i = 0; i < n; i++) cin >> price[i] >> stars[i];
    cout << mostStars(n, B, price, stars) << '\n';
    return 0;
}
