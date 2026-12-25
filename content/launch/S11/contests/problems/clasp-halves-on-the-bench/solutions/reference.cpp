#include <bits/stdc++.h>
using namespace std;

// half[0..n-1]; orders holds (l, r), positions from 1. Return q answers.
vector<int> claspCounts(int n, const vector<int>& half, int q, const vector<pair<int, int>>& orders) {
    int width = max(1, (int)(n / sqrt((double)q)));
    vector<int> order(q);
    for (int i = 0; i < q; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) {
        int x = orders[a].first / width, y = orders[b].first / width;
        if (x != y) return x < y;
        return x & 1 ? orders[a].second > orders[b].second : orders[a].second < orders[b].second;
    });
    vector<int> have(2 * n + 1, 0), answers(q);
    int left = 0, right = 0, made = 0;
    auto add = [&](int x) {
        if (have[n + x] < have[n - x]) made++;
        have[n + x]++;
    };
    auto drop = [&](int x) {
        have[n + x]--;
        if (have[n + x] < have[n - x]) made--;
    };
    for (int i : order) {
        int l = orders[i].first - 1, r = orders[i].second;
        while (right < r) add(half[right++]);
        while (left > l) add(half[--left]);
        while (right > r) drop(half[--right]);
        while (left < l) drop(half[left++]);
        answers[i] = made;  // viz: keep
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> half(n);
    for (int& x : half) cin >> x;
    vector<pair<int, int>> orders(q);
    for (auto& [l, r] : orders) cin >> l >> r;
    for (int a : claspCounts(n, half, q, orders)) cout << a << '\n';
    return 0;
}
