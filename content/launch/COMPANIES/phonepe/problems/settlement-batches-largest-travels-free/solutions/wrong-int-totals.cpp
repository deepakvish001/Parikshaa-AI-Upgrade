#include <bits/stdc++.h>
using namespace std;

long long smallestHeaviest(const vector<long long>& a, int k) {
    long long sum = 0, biggest = 0, second = 0;
    for (long long size : a) {
        sum += size;
        if (size > biggest) second = biggest, biggest = size;
        else second = std::max(second, size);
    }
    long long low = 0, high = std::max(0, (int)sum - (int)biggest - (int)second);
    while (low < high) {
        long long mid = (low + high) / 2;
        long long total = 0, top = 0, nextTop = 0;
        int batches = 1;
        for (long long size : a) {
            total += size;
            if (size > top) nextTop = top, top = size;
            else nextTop = std::max(nextTop, size);
            if (total - top - nextTop > mid) {
                batches++;
                total = top = size;
                nextTop = 0;
            }
        }
        if (batches <= k) high = mid;  // viz: guess
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << smallestHeaviest(a, k) << '\n';
    return 0;
}
