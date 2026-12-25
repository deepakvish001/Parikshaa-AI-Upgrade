#include <bits/stdc++.h>
using namespace std;

// days: the landing days in any order. Return the number of current days.
long long currentDays(int k, int w, vector<int> days) {
    sort(days.begin(), days.end());
    long long total = 0, counted = 0;
    for (size_t i = 0; i + k <= days.size(); i++) {
        long long start = max<long long>(days[i + k - 1], counted + 1);
        long long end = (long long)days[i] + w - 1;
        if (start <= end) {  // viz: group
            total += end - start + 1;
            counted = end;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, w;
    cin >> n >> k >> w;
    vector<int> days(n);
    for (int& d : days) cin >> d;
    cout << currentDays(k, w, days) << '\n';
    return 0;
}
