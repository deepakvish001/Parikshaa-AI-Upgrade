#include <bits/stdc++.h>
using namespace std;

// s[i] and e[i] are the times of booking i + 1. Return {length, booking}.
pair<int, int> bestCancel(int n, int T, const vector<int>& s, const vector<int>& e) {
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return s[a] < s[b]; });
    int best = 0, who = 1;
    auto offer = [&](int length, int booking) {
        if (length > best || (length == best && booking < who)) {
            best = length;
            who = booking;
        }
    };
    int top = 0, second = 0, owner = -1;
    for (int k = 0; k < n; k++) {
        int i = order[k];
        int after = k + 1 < n ? s[order[k + 1]] : T;
        offer(after - top, i + 1);  // viz: skip
        offer(s[i] - top, 1);
        if (owner >= 0) offer(s[i] - second, owner + 1);
        if (e[i] > top) {
            second = top;
            top = e[i];
            owner = i;
        } else if (e[i] > second) {
            second = e[i];
        }
    }
    offer(T - top, 1);
    offer(T - second, owner + 1);  // viz: last
    return {best, who};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<int> s(n), e(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i];
    auto [length, booking] = bestCancel(n, T, s, e);
    cout << length << ' ' << booking << '\n';
    return 0;
}
