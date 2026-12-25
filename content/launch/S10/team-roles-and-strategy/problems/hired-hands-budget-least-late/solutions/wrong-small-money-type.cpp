#include <bits/stdc++.h>
using namespace std;

struct Lot { int d, t, s, c; };
static bool fits(const vector<Lot>& lots, long long late, long long budget) {
    long long used = 0;
    int cost = 0;
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    for (const Lot& x : lots) {
        used += x.t;
        if (x.s > 0) heap.push({x.c, x.s});
        while (used > x.d + late) {
            if (heap.empty()) return false;
            auto [price, left] = heap.top();
            heap.pop();
            long long take = min<long long>(left, used - x.d - late);
            used -= take;
            cost += take * price;
            if (left > take) heap.push({price, (int)(left - take)});
        }
        if (cost > budget) return false;
    }
    return true;
}

// lot i: t[i] minutes, truck at d[i], at most s[i] minutes can be saved at c[i] rupees each
long long leastLate(long long budget, const vector<int>& t, const vector<int>& d, const vector<int>& s, const vector<int>& c) {
    int n = t.size();
    vector<Lot> lots(n);
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) {
        lots[i] = {d[i], t[i], s[i], c[i]};
        high += t[i];
    }
    sort(lots.begin(), lots.end(), [](const Lot& a, const Lot& b) { return a.d < b.d; });
    while (low < high) {
        long long mid = (low + high) / 2;
        if (fits(lots, mid, budget)) high = mid;  // viz: guess
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long budget;
    cin >> n >> budget;
    vector<int> t(n), d(n), s(n), c(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> d[i] >> s[i] >> c[i];
    cout << leastLate(budget, t, d, s, c) << '\n';
    return 0;
}
