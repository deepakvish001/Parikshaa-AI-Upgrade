#include <bits/stdc++.h>
using namespace std;

static bool fits(const vector<long long>& total, long long size, int k, int g) {
    int n = (int)total.size() - 1, far = n + 1;
    vector<int> used(n + 1, far), window(n + 1);
    used[0] = 0;
    int head = 0, tail = 0, low = 0;
    for (int end = g; end <= n; end++) {
        int start = end - g;
        if (used[start] < far) {
            while (tail > head && used[window[tail - 1]] >= used[start]) tail--;
            window[tail++] = start;
        }
        while (total[end] - total[low] > size) low++;
        while (tail > head && window[head] < low) head++;
        if (tail > head) used[end] = used[window[head]] + 1;
    }
    return used[n] <= k;
}

// Return the smallest size such that the hours split into at most k blocks of at least g hours each.
long long smallestCylinder(const vector<int>& need, int k, int g) {
    vector<long long> total(1, 0);
    for (int litres : need) total.push_back(total.back() + litres);
    long long low = 0, high = total.back();
    while (high - low > 1) {
        long long mid = (low + high) / 2;
        if (fits(total, mid, k, g)) high = mid;  // viz: try
        else low = mid;
    }
    return high;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, g;
    cin >> n >> k >> g;
    vector<int> need(n);
    for (int& x : need) cin >> x;
    cout << smallestCylinder(need, k, g) << '\n';
    return 0;
}
