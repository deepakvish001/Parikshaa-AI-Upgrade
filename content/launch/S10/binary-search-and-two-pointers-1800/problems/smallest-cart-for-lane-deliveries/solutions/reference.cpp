#include <bits/stdc++.h>
using namespace std;

long long leastTime(int n, long long C, const vector<int>& w, const vector<int>& p) {
    vector<long long> best(n + 1, 0);
    vector<int> big(n), gone(n, 0);
    int front = 0, back = 0, low = 0;
    long long load = 0;
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<tuple<long long, int, int>>> heap;
    for (int i = 0; i < n; i++) {
        while (back > front && p[big[back - 1]] <= p[i]) gone[big[--back]] = 1;
        if (back > front) heap.push({best[big[back - 1] + 1] + 2LL * p[i], big[back - 1], i});
        big[back++] = i;
        load += w[i];
        while (load > C) load -= w[low++];
        while (big[front] < low) front++;
        long long value = best[low] + 2LL * p[big[front]];
        while (!heap.empty()) {
            auto [other, j, k] = heap.top();
            if (j < low || gone[k]) heap.pop();
            else {
                value = min(value, other);
                break;
            }
        }
        best[i + 1] = value;
    }
    return best[n];
}

long long smallestCart(int n, long long T, const vector<int>& w, const vector<int>& p) {
    long long low = *max_element(w.begin(), w.end()), high = accumulate(w.begin(), w.end(), 0LL);
    if (2LL * *max_element(p.begin(), p.end()) > T) return -1;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        long long need = leastTime(n, mid, w, p);
        if (need <= T) high = mid;  // viz: test
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long T;
    cin >> n >> T;
    vector<int> w(n), p(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> p[i];
    cout << smallestCart(n, T, w, p) << '\n';
    return 0;
}
