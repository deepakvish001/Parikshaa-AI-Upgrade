#include <bits/stdc++.h>
using namespace std;

struct Shift {
    int from, to, pay;
};

// Return the least pay with exactly k sentries that watch every hour, or -1.
long long leastPay(int hours, int k, vector<Shift> shifts) {
    sort(shifts.begin(), shifts.end(), [](const Shift& x, const Shift& y) { return x.from < y.from; });
    long long m = shifts.size(), top = 0;
    for (const Shift& s : shifts) top = max<long long>(top, s.pay);
    // the least cost * 2^15 + number of sentries; false when some hour stays empty
    auto cheapest = [&](long long fee, long long& total) {
        using Item = pair<long long, int>;
        priority_queue<Item, vector<Item>, greater<Item>> heap;
        heap.push({0, 0});
        long long taken = 0;
        for (const Shift& s : shifts) {
            long long price = s.pay + fee;
            if (price < 0) {
                taken += price * 32768 + 1;
                price = 0;
            } else {
                price = price * 32768 + 1;
            }
            while (!heap.empty() && heap.top().second < s.from - 1) heap.pop();
            if (heap.empty()) return false;
            auto [cost, end] = heap.top();
            if (s.to > end) heap.push({cost + price, s.to});
        }
        while (!heap.empty() && heap.top().second < hours) heap.pop();
        if (heap.empty()) return false;
        total = heap.top().first + taken;
        return true;
    };
    long long low = 0, high = m * top + 1, total = 0;
    if (!cheapest(high, total) || (total & 32767) > k) return -1;
    while (low < high) {
        long long fee = low + (high - low) / 2;
        cheapest(fee, total);  // viz: fee
        if ((total & 32767) <= k) high = fee;
        else low = fee + 1;
    }
    cheapest(low, total);
    return (total >> 15) - low * (low == 0 ? (total & 32767) : k);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int hours, m, k;
    cin >> hours >> m >> k;
    vector<Shift> shifts(m);
    for (auto& s : shifts) cin >> s.from >> s.to >> s.pay;
    cout << leastPay(hours, k, shifts) << '\n';
    return 0;
}
