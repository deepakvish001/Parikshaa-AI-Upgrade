#include <bits/stdc++.h>
using namespace std;

bool enough(long long c, long long s, const vector<int>& demand) {
    long long sold = 0;
    for (long long day = 1; day <= (long long)demand.size(); day++) {
        sold = std::max(sold, (day - s) * c);
        sold += demand[day - 1];
        if (sold > (int)(day * c)) return false;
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
