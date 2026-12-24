#include <bits/stdc++.h>
using namespace std;

long long cheapestPasses(const vector<int>& days, int a, int b, int c) {
    int n = days.size();
    vector<long long> money(n + 1, 0);
    int week = 0, month = 0;
    for (int i = 0; i < n; i++) {
        week = 0;
        month = 0;
        for (int j = 0; j < i; j++) {
            if (days[j] <= days[i] - 7) week++;
            if (days[j] <= days[i] - 30) month++;
        }
        money[i + 1] = min({money[i] + a, money[week] + b, money[month] + c});  // viz: day
    }
    return money[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b, c;
    cin >> n >> a >> b >> c;
    vector<int> days(n);
    for (int& x : days) cin >> x;
    cout << cheapestPasses(days, a, b, c) << '\n';
    return 0;
}
