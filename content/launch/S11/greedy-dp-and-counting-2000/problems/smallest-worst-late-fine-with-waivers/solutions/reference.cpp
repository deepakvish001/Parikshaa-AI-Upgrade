#include <bits/stdc++.h>
using namespace std;

// Return the smallest possible largest fine after at most k waivers.
long long smallestWorstFine(int k, const vector<int>& t, const vector<int>& d, const vector<int>& w) {
    int n = t.size();
    vector<pair<long long, int>> order(n);
    auto waivers = [&](long long limit) {
        for (int i = 0; i < n; i++) order[i] = {d[i] + limit / w[i], t[i]};
        sort(order.begin(), order.end());
        priority_queue<int> heap;
        long long busy = 0;
        int dropped = 0;
        for (auto& f : order) {
            busy += f.second;
            heap.push(f.second);
            if (busy > f.first) {
                busy -= heap.top();
                heap.pop();
                dropped++;
            }
        }
        return dropped;
    };
    long long low = 0, high = (long long)*max_element(w.begin(), w.end()) * accumulate(t.begin(), t.end(), 0LL);
    while (low < high) {
        long long mid = (low + high) / 2;
        int used = waivers(mid);
        if (used <= k) {
            high = mid;  // viz: ok
        } else {
            low = mid + 1;  // viz: no
        }
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> t(n), d(n), w(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> d[i] >> w[i];
    cout << smallestWorstFine(k, t, d, w) << '\n';
    return 0;
}
