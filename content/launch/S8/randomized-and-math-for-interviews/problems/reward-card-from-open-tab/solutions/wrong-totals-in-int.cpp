#include <bits/stdc++.h>
using namespace std;

// Each order is {l, r, d}. Return the card number (or -1) for every order.
vector<int> pickCards(const vector<int>& weights, const vector<array<long long, 3>>& orders) {
    vector<int> total(1, 0);
    for (int w : weights) total.push_back((int)((unsigned)total.back() + (unsigned)w));
    vector<int> answers;
    for (const auto& order : orders) {
        int l = order[0], r = order[1];
        long long size = total[r] - total[l - 1];
        if (size == 0) {
            answers.push_back(-1);
            continue;
        }
        long long position = total[l - 1] + order[2] % size;
        int lo = l, hi = r;
        while (lo < hi) {
            int mid = (lo + hi) / 2;  // viz: halve
            if (total[mid] > position) hi = mid;
            else lo = mid + 1;
        }
        answers.push_back(lo);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> weights(n);
    for (int& w : weights) cin >> w;
    vector<array<long long, 3>> orders(q);
    for (auto& o : orders) cin >> o[0] >> o[1] >> o[2];
    for (int card : pickCards(weights, orders)) cout << card << '\n';
    return 0;
}
