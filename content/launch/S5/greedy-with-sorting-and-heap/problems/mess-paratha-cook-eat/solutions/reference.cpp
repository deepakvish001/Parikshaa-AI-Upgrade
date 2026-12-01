#include <bits/stdc++.h>
using namespace std;

// One tawa: the plates are cooked one after another, from minute 0.
// Friend i's plate takes cook[i] minutes on the tawa, then the friend eats for eat[i] minutes.
// Exchange argument: the slowest eater should get the plate first, so sort by eat, largest first.
long long finishTime(const vector<long long>& cook, const vector<long long>& eat) {
    int n = cook.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return eat[x] > eat[y]; });
    long long clock = 0, best = 0;
    for (int i : order) {
        long long c = cook[i], e = eat[i];
        clock += c;  // viz: cook
        long long done = clock + e;
        best = max(best, done);  // viz: done
    }
    return best;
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
