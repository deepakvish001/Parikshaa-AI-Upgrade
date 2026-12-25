#include <bits/stdc++.h>
using namespace std;

long long cheapestBoat(const vector<int>& fee, int k) {
    int n = fee.size();
    const long long big = 1000000000000LL;
    vector<long long> even(n + 1, big), odd(n + 1, big);
    even[0] = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = max(0, i - k + 1); j < i; j++) {
            even[i] = min(even[i], odd[j] + fee[i - 1]);
            odd[i] = min(odd[i], even[j] + fee[i - 1]);  // viz: ghat
        }
    }
    return even[n] >= big ? -1 : even[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> fee(n);
    for (int& x : fee) cin >> x;
    cout << cheapestBoat(fee, k) << '\n';
    return 0;
}
