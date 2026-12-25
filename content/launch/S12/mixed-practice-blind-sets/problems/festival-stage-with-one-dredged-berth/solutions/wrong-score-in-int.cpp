#include <bits/stdc++.h>
using namespace std;

// Return the largest (length * second smallest depth) over runs of 2 or more berths.
long long biggestStage(const vector<int>& d) {
    int n = d.size();
    vector<int> before(n + 2), after(n + 2), order(n);
    for (int i = 0; i < n + 2; i++) {
        before[i] = std::max(0, i - 1);
        after[i] = std::min(n + 1, i + 1);
    }
    for (int i = 0; i < n; i++) order[i] = i + 1;
    sort(order.begin(), order.end(), [&](int p, int q) {
        return d[p - 1] != d[q - 1] ? d[p - 1] > d[q - 1] : p > q;
    });
    long long best = 0;
    for (int i : order) {
        int left = before[i], right = after[i];
        long long wide = std::max(right - before[left], after[right] - left) - 1;
        int score = (int)(wide * d[i - 1]);
        if (wide >= 2 && score > best) {
            best = score;
        }
        after[left] = right;
        before[right] = left;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n);
    for (int& v : d) cin >> v;
    cout << biggestStage(d) << '\n';
    return 0;
}
