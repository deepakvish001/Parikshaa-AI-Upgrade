#include <bits/stdc++.h>
using namespace std;

long long countCalm(int n, int d, const vector<int>& w) {
    multiset<int> window;
    long long total = 0;
    int left = 0;
    for (int right = 0; right < n; right++) {
        window.insert(w[right]);
        while (window.size() > 2) {
            int low = *window.begin(), secondLow = *std::next(window.begin());
            int high = *window.rbegin(), secondHigh = *std::next(window.rbegin());
            if (secondHigh - low <= d || high - secondLow <= d) break;
            window.erase(window.find(w[left]));  // viz: drop
            left++;
        }
        total += right - left + 1;  // viz: add
    }
    return total;
}

int main() {
    int n, d;
    cin >> n >> d;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << countCalm(n, d, w) << '\n';
    return 0;
}
