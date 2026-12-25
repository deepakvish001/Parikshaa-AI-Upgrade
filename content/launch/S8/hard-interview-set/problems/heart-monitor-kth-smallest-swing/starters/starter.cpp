#include <bits/stdc++.h>
using namespace std;

long long windowsWithin(const vector<int>& a, int limit) {
    int n = a.size(), left = 0;
    deque<int> high, low;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        while (!high.empty() && a[high.back()] <= a[right]) high.pop_back();
        high.push_back(right);
        while (!low.empty() && a[low.back()] >= a[right]) low.pop_back();
        low.push_back(right);
        while (a[high.front()] - a[low.front()] > limit) {
            left++;
            if (high.front() < left) high.pop_front();
            if (low.front() < left) low.pop_front();
        }
        total += right - left + 1;
    }
    return total;
}

int kthSwing(const vector<int>& pulse, long long k) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
