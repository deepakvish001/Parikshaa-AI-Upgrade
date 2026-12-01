#include <bits/stdc++.h>
using namespace std;

// Wrong: counts all the cards first, adds the partners of every card and halves the total.
// When x + x == target, the card finds ITSELF in box x, so each such card adds one extra.
long long countPairs(const vector<int>& a, int target) {
    int top = 0;
    for (int x : a)
        if (x > top) top = x;
    vector<long long> cnt(top + 1, 0);
    for (int x : a) cnt[x]++;
    long long total = 0;
    for (int x : a) {
        int need = target - x;
        if (need >= 0 && need <= top) total += cnt[need];
    }
    return total / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << countPairs(a, target) << '\n';
    return 0;
}
