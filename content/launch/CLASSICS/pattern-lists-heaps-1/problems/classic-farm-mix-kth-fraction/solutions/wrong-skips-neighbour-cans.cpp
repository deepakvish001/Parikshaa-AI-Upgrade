#include <bits/stdc++.h>
using namespace std;

struct Mix {
    double value;
    int i, j;
    bool operator>(const Mix& other) const { return value > other.value; }
};

// sizes: 1 and then primes, increasing. Return {oil, water} of the k-th smallest sizes[i] / sizes[j], i < j.
pair<int, int> kthFraction(const vector<int>& sizes, int k) {
    int last = (int)sizes.size() - 1;
    priority_queue<Mix, vector<Mix>, greater<Mix>> heap;
    for (int i = 0; i < last; i++) {
        heap.push({(double)sizes[i] / sizes[last], i, last});  // viz: seed
    }
    for (int step = 1; step < k; step++) {
        Mix top = heap.top();
        heap.pop();  // viz: take
        int i = top.i, j = top.j;
        if (j - 1 > i + 1) heap.push({(double)sizes[i] / sizes[j - 1], i, j - 1});
    }
    return {sizes[heap.top().i], sizes[heap.top().j]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> sizes(n);
    for (int& v : sizes) cin >> v;
    auto [oil, water] = kthFraction(sizes, k);
    cout << oil << ' ' << water << '\n';
    return 0;
}
