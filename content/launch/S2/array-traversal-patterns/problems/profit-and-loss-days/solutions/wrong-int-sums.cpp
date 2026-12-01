#include <bits/stdc++.h>
using namespace std;

// Wrong: int sums. Past 2^31 - 1 signed overflow is undefined behaviour in C++,
// so the printed totals are garbage on big tests.
int totalProfit(const vector<long long>& a) {
    int profit = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] > 0) profit += a[i];
    }
    return profit;
}

int totalLoss(const vector<long long>& a) {
    int loss = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] < 0) loss += -a[i];
    }
    return loss;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long profit = totalProfit(a);
    long long loss = totalLoss(a);
    cout << profit << ' ' << loss << ' ' << profit - loss << '\n';
    return 0;
}
