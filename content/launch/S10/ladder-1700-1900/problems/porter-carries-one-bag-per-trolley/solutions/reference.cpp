#include <bits/stdc++.h>
using namespace std;

long long smallestLimit(int n, int m, const vector<int>& w) {
    long long low = 0, high = 0;
    for (int x : w) high += x;
    while (low < high) {
        long long mid = (low + high) / 2, total = 0, top = 0;
        int used = 1;
        for (int x : w) {
            total += x;
            if (x > top) top = x;
            if (total - top > mid) {
                used++;
                total = top = x;
            }
        }
        if (used <= m) high = mid;  // viz: fits
        else low = mid + 1;  // viz: tight
    }
    return low;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << smallestLimit(n, m, w) << '\n';
    return 0;
}
