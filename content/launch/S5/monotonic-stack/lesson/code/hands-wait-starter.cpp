#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> price(n);
    for (int& x : price) cin >> x;

    // wait[i] = (first day j > i with price[j] > price[i]) - i, or 0 if there is no such day.
    // TODO: fill wait[] in O(n) with a stack of indices whose prices never go up
    // from bottom to top. A double loop is too slow for n = 100000.
    vector<int> wait(n, 0);

    // TODO: the sum can pass 2 * 10^9, so choose its type with care.
    long long total = 0;
    int never = 0;  // days that never see a higher price
    cout << total << "\n" << never << "\n";
}
