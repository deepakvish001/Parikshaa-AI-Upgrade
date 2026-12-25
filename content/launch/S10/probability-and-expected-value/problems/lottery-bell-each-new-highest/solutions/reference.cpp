#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

int bellRings(vector<int> a) {
    int n = a.size();
    vector<long long> inv(n + 1, 1);
    for (int i = 2; i <= n; i++) inv[i] = (M - M / i) * inv[M % i] % M;
    sort(a.rbegin(), a.rend());
    long long answer = 0;
    int start = 0;
    for (int end = 0; end < n; end++) {
        if (end + 1 == n || a[end + 1] != a[end]) {  // viz: look
            answer = (answer + (end + 1 - start) * inv[end + 1]) % M;  // viz: add
            start = end + 1;
        }
    }
    return (int)answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bellRings(a) << '\n';
    return 0;
}
