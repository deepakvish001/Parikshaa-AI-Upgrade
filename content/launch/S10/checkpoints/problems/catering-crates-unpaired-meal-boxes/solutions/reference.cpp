#include <bits/stdc++.h>
using namespace std;

// dish[i] is the dish in box i. Return the sum of the lone counts of all blocks.
long long loneTotal(const vector<int>& dish) {
    int n = dish.size();
    unordered_map<int, int> since;
    unordered_map<int, long long> odd;
    since.reserve(2 * n);
    odd.reserve(2 * n);
    for (int i = 1; i <= n; i++) {
        int d = dish[i - 1];
        auto it = since.find(d);
        if (it != since.end()) {  // viz: box
            odd[d] += i - it->second;
            since.erase(it);
        } else {
            since[d] = i;
        }
    }
    for (auto& [d, i] : since) odd[d] += n + 1 - i;
    long long total = 0;
    for (auto& [d, k] : odd) total += k * (n + 1 - k);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> dish(n);
    for (int& d : dish) cin >> d;
    cout << loneTotal(dish) << '\n';
    return 0;
}
