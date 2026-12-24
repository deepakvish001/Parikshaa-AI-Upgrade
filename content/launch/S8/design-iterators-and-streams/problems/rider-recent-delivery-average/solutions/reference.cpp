#include <bits/stdc++.h>
using namespace std;

struct RecentAverage {
    int k;
    deque<int> times;
    long long total = 0;
    RecentAverage(int k) : k(k) {}
    long long add(int t) {
        times.push_back(t);
        total += t;
        if ((int)times.size() > k) {
            total -= times.front();
            times.pop_front();
        }
        return total / (long long)times.size();  // viz: add
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    RecentAverage rider(k);
    while (q--) {
        int t;
        cin >> t;
        cout << rider.add(t) << '\n';
    }
    return 0;
}
