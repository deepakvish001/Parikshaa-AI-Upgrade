#include <bits/stdc++.h>
using namespace std;

long long dropsToAdd(int n, const vector<long long>& a) {
    long long sips = 0, last = 0, total = 0;
    for (int i = 0; i + 1 < n; i++) {
        last = max(0LL, a[i] - last);  // viz: pair
        sips += last;
    }
    if (a[n - 1] > last) {
        sips += a[n - 1] - last;  // viz: end
    }
    for (int i = 0; i < n; i++) total += i % 2 ? -a[i] : a[i];
    return llabs(total);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    cout << dropsToAdd(n, a) << '\n';
    return 0;
}
