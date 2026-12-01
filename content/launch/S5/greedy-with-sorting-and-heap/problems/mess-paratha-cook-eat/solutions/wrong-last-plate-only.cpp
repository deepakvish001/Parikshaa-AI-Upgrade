#include <bits/stdc++.h>
using namespace std;

// Wrong: sorts correctly, but returns only the finish time of the LAST plate cooked.
// An earlier friend with a long meal can still be eating after the last friend is done.
long long finishTime(const vector<long long>& cook, const vector<long long>& eat) {
    int n = cook.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return eat[x] > eat[y]; });
    long long clock = 0;
    for (int i : order) clock += cook[i];
    return clock + eat[order[n - 1]];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> cook(n), eat(n);
        for (int i = 0; i < n; i++) cin >> cook[i] >> eat[i];
        cout << finishTime(cook, eat) << '\n';
    }
    return 0;
}
