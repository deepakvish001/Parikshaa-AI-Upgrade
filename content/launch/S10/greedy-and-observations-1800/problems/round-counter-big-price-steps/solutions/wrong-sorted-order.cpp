#include <bits/stdc++.h>
using namespace std;

pair<int, vector<long long>> bigSteps(long long D, vector<long long> a) {
    sort(a.begin(), a.end());
    int n = a.size();
    int most = 0, left = 0;
    for (int right = 0; right < n; right++) {
        while (a[right] - a[left] >= D) left++;
        most = max(most, right - left + 1);  // viz: window
    }
    vector<long long> order;
    order = a;
    return {n - most, order};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long D;
    cin >> n >> D;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    auto [jumps, order] = bigSteps(D, p);
    cout << jumps << '\n';
    for (int i = 0; i < n; i++) cout << order[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
