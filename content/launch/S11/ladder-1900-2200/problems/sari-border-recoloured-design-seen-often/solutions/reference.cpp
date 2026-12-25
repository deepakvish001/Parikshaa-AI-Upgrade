#include <bits/stdc++.h>
using namespace std;

// Return {L, start} with start counted from 1.
pair<int, int> longestDesign(int k, const vector<int>& c) {
    int n = c.size();
    const long long M1 = 67108859, M2 = 67108837, B = 131101;
    vector<int> prev(n, -1), after(n, n);
    unordered_map<int, int> last;
    last.reserve(2 * n);
    for (int i = 0; i < n; i++) {
        auto it = last.find(c[i]);
        if (it != last.end()) {
            prev[i] = it->second;
            after[it->second] = i;
        }
        last[c[i]] = i;
    }
    vector<long long> p1(n + 1, 1), p2(n + 1, 1);
    for (int i = 1; i <= n; i++) {
        p1[i] = p1[i - 1] * B % M1;
        p2[i] = p2[i - 1] * B % M2;
    }
    auto firstPlace = [&](int size) {
        long long h1 = 0, h2 = 0;
        for (int i = 0; i < size; i++) {
            int v = prev[i] >= 0 ? i - prev[i] : 0;
            h1 = (h1 * B + v) % M1;
            h2 = (h2 * B + v) % M2;
        }
        vector<long long> keys;
        for (int left = 0; left + size <= n; left++) {
            keys.push_back(h1 * M2 + h2);  // viz: window
            int right = left + size;
            if (right == n) break;
            int j = after[left];
            if (j < right) {
                h1 = (h1 - (j - left) * p1[right - 1 - j] % M1 + M1) % M1;
                h2 = (h2 - (j - left) * p2[right - 1 - j] % M2 + M2) % M2;
            }
            int add = prev[right] > left ? right - prev[right] : 0;
            h1 = (h1 * B + add) % M1;
            h2 = (h2 * B + add) % M2;
        }
        vector<long long> sorted = keys;
        sort(sorted.begin(), sorted.end());
        for (int left = 0; left < (int)keys.size(); left++) {
            auto range = equal_range(sorted.begin(), sorted.end(), keys[left]);
            if (range.second - range.first >= k) return left;
        }
        return -1;
    };
    int low = 1, high = n - k + 1;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        if (firstPlace(mid) >= 0) low = mid;
        else high = mid - 1;
    }
    return {low, firstPlace(low) + 1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    auto [length, start] = longestDesign(k, c);
    cout << length << ' ' << start << '\n';
    return 0;
}
