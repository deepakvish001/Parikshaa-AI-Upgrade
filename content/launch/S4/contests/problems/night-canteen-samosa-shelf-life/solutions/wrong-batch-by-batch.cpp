#include <bits/stdc++.h>
using namespace std;

bool enough(long long c, long long s, const vector<int>& demand) {
    vector<long long> left(demand.size(), 0);
    for (long long day = 0; day < (long long)demand.size(); day++) {
        left[day] = c;
        long long want = demand[day];
        for (long long b = std::max(0LL, day - s + 1); b <= day; b++) {
            long long take = std::min(want, left[b]);
            left[b] -= take;
            want -= take;
        }
        if (want > 0) return false;
    }
    return true;
}

long long smallestBatch(int s, const vector<int>& demand) {
    long long low = 0, high = *max_element(demand.begin(), demand.end());
    while (low < high) {
        long long mid = (low + high) / 2;
        if (enough(mid, s, demand)) {  // viz: try
            high = mid;  // viz: lower
        } else {
            low = mid + 1;  // viz: raise
        }
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    cin >> n >> s;
    vector<int> demand(n);
    for (int& x : demand) cin >> x;
    cout << smallestBatch(s, demand) << '\n';
    return 0;
}
