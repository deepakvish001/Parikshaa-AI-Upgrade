#include <bits/stdc++.h>
using namespace std;

void solveDays(const vector<long long>& price, const vector<long long>& rent, vector<int>& day, int lo, int hi, int first, int last) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, pick = -1;
    long long best = 0;
    for (int j = max(mid, first); j <= last; j++) {
        long long value = price[j] - rent[j - mid];
        if (pick < 0 || value > best) best = value, pick = j;
    }
    day[mid] = pick + 1;  // viz: mid
    solveDays(price, rent, day, lo, mid - 1, first, pick);
    solveDays(price, rent, day, mid + 1, hi, pick, last);
}

// price[0..n-1], fee[0..n-2]. Return the 1-based selling day of each arrival day.
vector<int> bestDays(int n, const vector<long long>& price, const vector<long long>& fee) {
    vector<long long> rent(n, 0);
    for (int d = 1; d < n; d++) rent[d] = (int)(rent[d - 1] + fee[d - 1]);
    vector<int> day(n, 0);
    solveDays(price, rent, day, 0, n - 1, 0, n - 1);
    return day;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> price(n), fee(n - 1);
    for (auto& x : price) cin >> x;
    for (auto& x : fee) cin >> x;
    vector<int> day = bestDays(n, price, fee);
    for (int i = 0; i < n; i++) cout << day[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
